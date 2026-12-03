"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Masthead } from "@/components/ui-kit";
import {
  CONFUSABLE,
  CONFUSABLE_PAIRS,
  QUESTIONS,
  getQuestion,
  searchQuestions,
} from "@/lib/questions";
import {
  categoryLabel,
  pairDistinction,
  termAliases,
  termDescription,
  termEn,
  termName,
} from "@/lib/term-text";
import { useLocale, useT } from "@/lib/use-locale";

/** 英語では英語名・英語の別名・英語の説明も検索対象にする。 */
function searchEnglish(query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return QUESTIONS;
  }
  return QUESTIONS.filter((question) => {
    const haystack = [
      question.nameEn,
      ...(termEn(question.id)?.aliases ?? []),
      termDescription("en", question),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

export function DictionaryClient() {
  const [query, setQuery] = useState("");
  const locale = useLocale();
  const t = useT();

  const results = useMemo(
    () => (locale === "en" ? searchEnglish(query) : searchQuestions(query)),
    [locale, query],
  );
  const comparisons = useMemo(
    () =>
      CONFUSABLE_PAIRS.map((pair) => ({
        a: getQuestion(pair.a),
        b: getQuestion(pair.b),
        distinction: pairDistinction(locale, pair.a, pair.b) ?? pair.distinction,
      })).filter((item) => item.a && item.b),
    [locale],
  );

  return (
    <main className="flex flex-1 flex-col">
      <Masthead right={<span className="instrument">{t("common.termsCount", { count: QUESTIONS.length })}</span>} />

      <header className="border-b border-ink pb-4">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-tight sm:text-[2.25rem]">
          {t("dict.title")}
        </h1>
        <p className="mt-2 max-w-[38rem] text-sm leading-relaxed text-ink-soft">{t("dict.lead")}</p>
        <label className="mt-3 flex items-center gap-1.5 border border-rule-strong px-2">
          <span aria-hidden="true" className="text-muted">
            ⌕
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("dict.placeholder")}
            aria-label={t("dict.searchAria")}
            className="w-full bg-transparent py-2 text-sm outline-none"
          />
        </label>
        <p className="mt-1 text-[11px] text-muted">{t("dict.results", { count: results.length })}</p>
      </header>

      <section aria-label={t("dict.title")} className="mt-4">
        {results.length === 0 ? (
          <p className="border-b border-rule py-4 text-sm text-muted">
            {t("dict.empty")}
            {t("dict.emptyHint")}
          </p>
        ) : (
          <ul>
            {results.map((question) => {
              const aliases = termAliases(locale, question);
              return (
                <li key={question.id} className="border-b border-rule py-3">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <h2 className="text-sm font-bold">{termName(locale, question)}</h2>
                    {locale === "ja" ? (
                      <span className="instrument text-[11px] text-muted">
                        {question.nameEn}
                        {question.reading ? `（${question.reading}）` : ""}
                      </span>
                    ) : null}
                    <span className="border border-rule-strong px-1.5 py-px text-[10px] text-muted">
                      {categoryLabel(locale, question.category)}
                    </span>
                  </div>
                  {aliases.length > 0 && (
                    <p className="mt-1 text-[11px] text-ink-soft">
                      {t("dict.aliases")}: {aliases.join(" / ")}
                    </p>
                  )}
                  {CONFUSABLE[question.id]?.length > 0 && (
                    <p className="mt-0.5 text-[11px] text-muted">
                      {t("dict.confusable")}:{" "}
                      {CONFUSABLE[question.id]
                        .map((id) => {
                          const partner = getQuestion(id);
                          return partner ? termName(locale, partner) : null;
                        })
                        .filter(Boolean)
                        .join(" / ")}
                    </p>
                  )}
                  <p className="mt-1 max-w-[42rem] text-xs leading-relaxed text-ink-soft">
                    {termDescription(locale, question)}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-label={t("dict.tips")} className="mt-6">
        <div className="flex items-baseline justify-between gap-2 border-b border-ink pb-1">
          <h2 className="text-sm font-bold">{t("dict.tips")}</h2>
          <span className="text-[11px] text-muted">{t("dict.pairs", { count: comparisons.length })}</span>
        </div>
        <ul>
          {comparisons.map((item) => (
            <li key={`${item.a!.id}-${item.b!.id}`} className="border-b border-rule py-3">
              <p className="text-sm font-bold">
                {termName(locale, item.a!)}
                <span className="mx-1 text-muted">/</span>
                {termName(locale, item.b!)}
              </p>
              <p className="mt-1 max-w-[42rem] text-xs leading-relaxed text-ink-soft">
                {item.distinction}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          prefetch={false}
          href="/quiz?count=10&time=5&mode=confusable&reveal=manual"
          className="focus-ring bg-ink px-5 py-3 text-sm font-bold text-paper transition-colors hover:bg-ink-soft"
        >
          {t("dict.startConfusable")}
        </Link>
        <Link
          prefetch={false}
          href="/terms"
          className="focus-ring border border-rule-strong px-5 py-3 text-sm font-bold transition-colors hover:border-ink"
        >
          {t("dict.openTerms")}
        </Link>
        <Link
          prefetch={false}
          href="/"
          className="focus-ring border border-rule-strong px-5 py-3 text-sm font-bold transition-colors hover:border-ink"
        >
          {t("common.backHome")}
        </Link>
      </div>
    </main>
  );
}
