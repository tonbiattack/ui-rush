"use client";

import Link from "next/link";
import { Masthead } from "@/components/ui-kit";
import { useT } from "@/lib/use-locale";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useT();

  return (
    <main className="flex flex-1 flex-col">
      <Masthead />
      <h1 className="text-xl font-bold">{t("notice.errorTitle")}</h1>
      <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-ink-soft">
        {t("notice.errorBody")}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={reset}
          className="focus-ring bg-ink px-5 py-3 text-sm font-bold text-paper"
        >
          {t("notice.errorRetry")}
        </button>
        <Link
          prefetch={false}
          href="/"
          className="focus-ring border border-rule-strong px-5 py-3 text-sm font-bold hover:border-ink"
        >
          {t("common.backHome")}
        </Link>
      </div>
    </main>
  );
}
