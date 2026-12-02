import { useSyncExternalStore } from "react";
import { type Locale } from "@/lib/locale-types";
import { isLocale, t } from "@/lib/i18n";

export const LOCALE_KEY = "ui-rush/locale/v1";
const LOCALE_EVENT = "ui-rush:locale";

let cachedRaw: string | null | undefined;
let cachedValue: Locale = "ja";

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(LOCALE_KEY);
  } catch {
    return null;
  }
}

export function getLocaleSnapshot(): Locale {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = isLocale(raw) ? raw : "ja";
  }
  return cachedValue;
}

function subscribe(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_KEY || event.key === null) {
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(LOCALE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LOCALE_EVENT, onChange);
  };
}

/** 言語を保存する。読み込みに失敗しても、その場の表示は既定の日本語のまま続く。 */
export function saveLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_KEY, locale);
    cachedRaw = undefined;
  } catch {
    // 保存できなくても表示は切り替えられる。
  }
  window.dispatchEvent(new Event(LOCALE_EVENT));
}

/** 現在の言語。サーバー側では常に日本語を返し、ハイドレーション後に保存値を反映する。 */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getLocaleSnapshot, () => "ja");
}

/** 画面用の翻訳関数。キーと差し込み値を渡す。 */
export function useT(): (key: Parameters<typeof t>[1], vars?: Record<string, string | number>) => string {
  const locale = useLocale();
  return (key, vars) => t(locale, key, vars);
}
