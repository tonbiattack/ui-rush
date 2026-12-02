import type { Locale } from "@/lib/locale-types";
import { MESSAGES, type MessageKey } from "@/lib/messages";

export type { Locale, MessageKey };

/** 対応言語。既定は日本語。 */
export const LOCALES: readonly Locale[] = ["ja", "en"] as const;

export function isLocale(value: unknown): value is Locale {
  return value === "ja" || value === "en";
}

/**
 * 画面文言を引く。`{name}` 形式の差し込みに対応する。
 * 辞書に無い言語・キーは型で防いでいるため、ここでは分岐しない。
 */
export function t(
  locale: Locale,
  key: MessageKey,
  vars?: Record<string, string | number>,
): string {
  const template = MESSAGES[locale][key];
  if (!vars) {
    return template;
  }
  return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in vars ? String(vars[name]) : whole,
  );
}

/**
 * 言語ごとの切り替え表示名。その言語自身で書く（日本語話者にも英語話者にも読める）。
 */
export const LOCALE_NAMES: Record<Locale, string> = {
  ja: "日本語",
  en: "English",
};
