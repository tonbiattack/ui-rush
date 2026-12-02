"use client";

import Link from "next/link";
import { TermCard } from "@/components/term-card";
import { Masthead } from "@/components/ui-kit";
import { CATEGORY_ORDER, QUESTIONS } from "@/lib/questions";
import { categoryLabel } from "@/lib/term-text";
import { useLocale, useT } from "@/lib/use-locale";

/**
 * 用語図鑑。サーバー側では日本語で描画し、ハイドレート後に保存された言語へ切り替える。
 * 本文をクライアント側に置くことで、一覧を表示したまま言語を切り替えられる。
 */
export function TermsClient() {
  const locale = useLocale();
  const t = useT();
  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    label: categoryLabel(locale, category),
    questions: QUESTIONS.filter((question) => question.category === category),
  })).filter((group) => group.questions.length > 0);

  return (
    <main className="flex flex-1 flex-col">
      <Masthead right={<span className="instrument">{t("common.termsCount", { count: QUESTIONS.length })}</span>} />

      <header className="border-b border-ink pb-4">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-tight sm:text-[2.25rem]">
          {t("terms.title")}
        </h1>
        <p className="mt-2 max-w-[42rem] text-sm leading-relaxed text-ink-soft">
          {t("terms.lead", { count: QUESTIONS.length })}
        </p>
        <nav aria-label={t("terms.categories")} className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
          {grouped.map((group) => (
            <a
              key={group.category}
              href={`#category-${group.category}`}
              className="focus-ring text-muted underline underline-offset-4 hover:text-ink"
            >
              {group.label}
              <span className="instrument ml-1">{group.questions.length}</span>
            </a>
          ))}
        </nav>
      </header>

      {grouped.map((group) => (
        <section
          key={group.category}
          id={`category-${group.category}`}
          aria-label={group.label}
          className="mt-6 scroll-mt-4"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-ink pb-1">
            <h2 className="text-sm font-bold">{group.label}</h2>
            <span className="instrument text-[11px] text-muted">
              {t("terms.count", { count: group.questions.length })}
            </span>
          </div>
          <ul>
            {group.questions.map((question) => (
              <li key={question.id}>
                <TermCard question={question} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          prefetch={false}
          href="/quiz?count=10&time=5&mode=normal&reveal=manual"
          className="focus-ring bg-ink px-5 py-3 text-sm font-bold text-paper transition-colors hover:bg-ink-soft"
        >
          {t("home.start")}
        </Link>
        <Link
          prefetch={false}
          href="/dictionary"
          className="focus-ring border border-rule-strong px-5 py-3 text-sm font-bold transition-colors hover:border-ink"
        >
          {t("terms.openDictionary")}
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
