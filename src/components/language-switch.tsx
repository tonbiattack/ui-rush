"use client";

import { useEffect } from "react";
import { LOCALE_NAMES, LOCALES } from "@/lib/i18n";
import { saveLocale, useLocale, useT } from "@/lib/use-locale";

const cx = (...values: Array<string | false | null | undefined>) =>
  values.filter(Boolean).join(" ");

/** 表示言語の切り替え。選択はこのブラウザに保存され、ページを移っても続く。 */
export function LanguageSwitch() {
  const locale = useLocale();
  const t = useT();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div role="group" aria-label={t("lang.switch")} className="flex items-baseline gap-2">
      {LOCALES.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => saveLocale(item)}
          aria-pressed={locale === item}
          className={cx(
            "focus-ring text-[11px] transition-colors",
            locale === item
              ? "font-bold text-ink underline underline-offset-4"
              : "text-muted hover:text-ink",
          )}
        >
          {LOCALE_NAMES[item]}
        </button>
      ))}
    </div>
  );
}
