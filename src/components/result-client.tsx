"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { getQuestion, type Question } from "@/lib/questions";
import { loadResult, type StoredResult } from "@/lib/result-storage";
import { summarizeAnswers, type QuizMode, type QuizResult } from "@/lib/quiz";
import { Figure, Masthead } from "@/components/ui-kit";
import { InstructionExample } from "@/components/term-detail";
import {
  bestScoreFor,
  recordScore,
  recordTimeAttack,
  scoreKey,
  useBestScores,
} from "@/lib/use-best-scores";
import {
  elapsedMsForAnswer,
  formatSeconds,
  gradeFor,
  summarizeScore,
  summarizeTiming,
  type Grade,
} from "@/lib/score";
import { useLocale, useT } from "@/lib/use-locale";
import { termName } from "@/lib/term-text";
import type { MessageKey } from "@/lib/messages";

interface WeakItem {
  question: Question;
  outcome: "incorrect" | "timeout";
  selectedChoiceId: string | null;
}

function buildResult(stored: StoredResult): {
  summary: QuizResult;
  weak: WeakItem[];
  score: number;
  maxCombo: number;
  averageMs: number | null;
  fastestMs: number | null;
} {
  // タイムアタックは同じ問題を繰り返すため、出題数ではなく回答数を分母にする。
  const total =
    stored.mode === "timeattack" ? stored.answers.length : stored.questionIds.length;
  const summary = summarizeAnswers(stored.answers, total);

  // 保存済みの得点があればそれを使う。旧データは回答列から計算し直す。
  const limitMs = stored.timeLimitSec * 1000;
  const computed = summarizeScore(stored.answers, limitMs);
  const score = stored.score ?? computed.total;
  const maxCombo = stored.maxCombo ?? computed.maxCombo;

  // 旧UIパーツ探しの結果は残り時間が常に0で、解答時間を復元できない。
  const computedTiming =
    stored.mode === "spotlight" && !stored.timingRecorded
      ? null
      : summarizeTiming(stored.answers, limitMs);
  const averageMs = computedTiming?.averageMs ?? null;
  const fastestMs = computedTiming?.fastestMs ?? null;

  const weak: WeakItem[] = [];
  for (const answer of stored.answers) {
    if (answer.outcome === "correct") {
      continue;
    }
    const question = getQuestion(answer.questionId);
    if (!question) {
      continue;
    }
    weak.push({
      question,
      outcome: answer.outcome === "timeout" ? "timeout" : "incorrect",
      selectedChoiceId: answer.selectedChoiceId,
    });
  }

  return { summary, weak, score, maxCombo, averageMs, fastestMs };
}

/** 評価の意味。Sだけを特別扱いせず、次に何をすれば上がるかを添える。 */
const GRADE_KEYS: Record<Grade, MessageKey> = {
  S: "result.gradeS",
  A: "result.gradeA",
  B: "result.gradeB",
  C: "result.gradeC",
  D: "result.gradeD",
};

/** 得点は4桁までなので、桁区切りだけ自前で入れる（ロケール依存を避ける）。 */
function formatPoints(value: number): string {
  return String(Math.max(0, Math.round(value))).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const MODE_KEYS: Record<QuizMode, MessageKey> = {
  normal: "mode.normal",
  review: "mode.review",
  confusable: "mode.confusable",
  reverse: "mode.reverse",
  keyboard: "mode.keyboard",
  timeattack: "mode.timeattack",
  spaced: "mode.spaced",
  spotlight: "mode.spotlight",
  practical: "mode.practical",
  daily: "mode.daily",
};

/** 結果の共有。得点と正答率だけを載せ、学習履歴は含めない。 */
function ShareResult({
  text,
  onCopy,
  label,
  xLabel,
  copyLabel,
  hint,
  previewLabel,
}: {
  text: string;
  onCopy: () => void;
  label: string;
  xLabel: string;
  copyLabel: string;
  hint: string;
  previewLabel: string;
}) {
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  return (
    <section aria-label={label} className="mt-6 border border-rule-strong bg-surface px-3 py-3">
      <h2 className="text-sm font-bold">{label}</h2>
      <p className="mt-0.5 text-[11px] leading-relaxed text-muted">{hint}</p>
      <p className="mt-2 border border-rule bg-paper px-2 py-1.5 text-xs leading-relaxed text-ink-soft">
        <span className="mr-2 text-[10px] font-bold text-muted">{previewLabel}</span>
        {text}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <a
          href={xHref}
          target="_blank"
          rel="noreferrer noopener"
          className="focus-ring bg-ink px-4 py-2 text-xs font-bold text-paper transition-colors hover:bg-ink-soft"
        >
          {xLabel}
        </a>
        <button
          type="button"
          onClick={onCopy}
          className="focus-ring border border-rule-strong px-4 py-2 text-xs font-bold transition-colors hover:border-ink"
        >
          {copyLabel}
        </button>
      </div>
    </section>
  );
}

export function ResultClient() {
  const router = useRouter();
  const locale = useLocale();
  const t = useT();
  // このコンポーネントはClientOnly配下でのみ描画されるため、初期化時に直接読み取れる。
  const [stored] = useState<StoredResult | null>(() => loadResult());
  const best = useBestScores();
  // タイムアタックは自己ベストを更新する。表示のため、初回に一度だけ判定する。
  const [bestUpdated] = useState(() => {
    const result = loadResult();
    if (!result || result.mode !== "timeattack") {
      return false;
    }
    const correct = result.answers.filter((answer) => answer.outcome === "correct").length;
    return recordTimeAttack(correct);
  });
  // 得点の自己ベストも条件ごとに更新する。更新したかどうかを結果画面に出す。
  const [scoreBestUpdated] = useState(() => {
    const result = loadResult();
    if (!result) {
      return false;
    }
    const computed = summarizeScore(result.answers, result.timeLimitSec * 1000);
    const score = result.score ?? computed.total;
    if (score <= 0) {
      return false;
    }
    return recordScore(
      scoreKey(result.mode, result.questionCount, result.timeLimitSec),
      score,
    );
  });

  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const data = useMemo(() => (stored ? buildResult(stored) : null), [stored]);

  const shareText = useMemo(() => {
    if (!stored || !data) {
      return "";
    }
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const url = typeof window === "undefined" ? "" : `${window.location.origin}${basePath}/`;
    if (stored.mode === "daily" && stored.dailyDateKey) {
      return t("share.templateDaily", {
        date: stored.dailyDateKey,
        correct: data.summary.correct,
        total: data.summary.total,
        accuracy: data.summary.accuracy,
        score: formatPoints(data.score),
        url,
      });
    }
    return t("share.template", {
      mode: t(MODE_KEYS[stored.mode]),
      correct: data.summary.correct,
      total: data.summary.total,
      accuracy: data.summary.accuracy,
      score: formatPoints(data.score),
      url,
    });
  }, [stored, data, t]);

  const handleCopy = () => {
    const write = async () => {
      try {
        await navigator.clipboard.writeText(shareText);
      } catch {
        // Clipboard API が使えない環境では選択してコピーにフォールバックする。
        const area = document.createElement("textarea");
        area.value = shareText;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    };
    void write();
  };

  if (!stored || !data) {
    return (
      <main className="flex flex-1 flex-col">
        <Masthead />
        <h1 className="text-xl font-bold">{t("notice.noRecord")}</h1>
        <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-ink-soft">
          {t("notice.noRecordBody")}
        </p>
        <div className="mt-5">
          <Link prefetch={false} href="/" className="focus-ring bg-ink px-5 py-3 text-sm font-bold text-paper">
            {t("common.backHome")}
          </Link>
        </div>
      </main>
    );
  }

  const { summary, weak, score, maxCombo, averageMs, fastestMs } = data;
  const retryMode: QuizMode =
    stored.mode === "normal" || stored.mode === "spaced" ? "normal" : stored.mode;
  const retryHref = `/quiz?count=${stored.questionCount}&time=${stored.timeLimitSec}&mode=${retryMode}&reveal=${stored.revealMode}`;
  const reviewIds = Array.from(new Set(weak.map((item) => item.question.id)));
  const reviewHref = `/quiz?count=${stored.questionCount}&time=${stored.timeLimitSec}&mode=review&reveal=${stored.revealMode}&ids=${reviewIds.join(",")}`;
  const correctRatio = summary.total === 0 ? 0 : summary.correct / summary.total;
  const grade = gradeFor(summary.accuracy, summary.total);
  const bestKey = scoreKey(stored.mode, stored.questionCount, stored.timeLimitSec);
  const bestScore = bestScoreFor(best, bestKey);
  // 自己ベストとの差。更新した直後は bestScore が今回の得点になっている。
  const gapToBest = bestScore - score;
  const timingAvailable = stored.mode !== "spotlight" || stored.timingRecorded;
  const timeUnit = t("common.seconds");
  const countUnit = t("common.questions");

  return (
    <main className="flex flex-1 flex-col">
      <Masthead right={<span className="instrument">{t("result.title")}</span>} />

      <header className="border-b border-ink pb-4">
        <p className="text-[11px] text-muted">
          {t(MODE_KEYS[stored.mode])} ·{" "}
          {stored.mode === "timeattack"
            ? `${stored.timeLimitSec * 0}+60${timeUnit}`
            : `${stored.timeLimitSec}${timeUnit} · ${
                stored.revealMode === "auto" ? t("reveal.auto") : t("reveal.manual")
              }`}
        </p>
        {stored.mode === "daily" && stored.dailyDateKey && (
          <p className="mt-0.5 text-[11px] text-muted">
            {t("result.dailyDate", { date: stored.dailyDateKey })}
          </p>
        )}
        <div className="mt-1 flex items-end gap-3">
          <p className="instrument text-6xl font-semibold leading-none">
            {summary.correct}
            <span className="text-2xl text-muted">/{summary.total}</span>
          </p>
          <p className="pb-1 text-sm text-muted">
            {stored.mode === "timeattack"
              ? `${t("result.correctOf")}（${60}${timeUnit}）`
              : t("result.correctOf")}
          </p>
        </div>
        {stored.mode === "timeattack" && (
          <p className="mt-1 text-[11px] text-muted">
            {bestUpdated ? t("result.newBest") : t("result.best")}
          </p>
        )}

        {/* 得点と評価。正答数だけでなく、速さと連続正解の結果も並べる。 */}
        <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-2 border-t border-rule pt-3">
          <div>
            <p className="text-[10px] text-muted">{t("result.score")}</p>
            <p data-testid="final-score" className="instrument text-4xl font-semibold leading-none">
              {formatPoints(score)}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted">{t("result.grade")}</p>
            <p data-testid="final-grade" className="instrument text-4xl font-semibold leading-none">
              {grade}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted">{t("result.maxCombo")}</p>
            <p className="instrument text-4xl font-semibold leading-none">
              {maxCombo}
              <span className="ml-1 text-xs font-medium text-muted">{countUnit}</span>
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted">{t("result.average")}</p>
            <p
              data-testid="final-average-seconds"
              className="instrument text-4xl font-semibold leading-none"
            >
              {formatSeconds(averageMs)}
              {averageMs !== null && <span className="ml-1 text-xs font-medium text-muted">{timeUnit}</span>}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted">{t("result.fastest")}</p>
            <p
              data-testid="final-fastest-seconds"
              className="instrument text-4xl font-semibold leading-none"
            >
              {formatSeconds(fastestMs)}
              {fastestMs !== null && <span className="ml-1 text-xs font-medium text-muted">{timeUnit}</span>}
            </p>
          </div>
          <div className="min-w-[12rem] flex-1">
            <p className="text-[10px] text-muted">{t("result.best")}</p>
            <p className="instrument text-sm font-semibold">
              {formatPoints(bestScore)}
              {scoreBestUpdated ? (
                <span className="ml-2 text-[11px] font-bold text-correct">{t("result.newBest")}</span>
              ) : gapToBest > 0 ? (
                <span className="ml-2 text-[11px] font-medium text-muted">
                  {t("result.toBest", { points: formatPoints(gapToBest) })}
                </span>
              ) : null}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-muted">{t(GRADE_KEYS[grade])}</p>
          </div>
        </div>

        {/* 正誤の比率を1本の帯で示す。色だけに頼らず、下の数値でも確認できる。 */}
        <div
          className="mt-3 flex h-2 overflow-hidden bg-rule"
          role="img"
          aria-label={`${t("result.correct")} ${summary.correct} / ${t("result.incorrect")} ${summary.incorrect} / ${t("result.timeout")} ${summary.timeout}`}
        >
          <span style={{ width: `${correctRatio * 100}%` }} className="bg-correct" />
          <span
            style={{ width: `${(summary.total === 0 ? 0 : summary.incorrect / summary.total) * 100}%` }}
            className="bg-wrong"
          />
          <span
            style={{ width: `${(summary.total === 0 ? 0 : summary.timeout / summary.total) * 100}%` }}
            className="bg-timeout"
          />
        </div>
      </header>

      <dl className="grid grid-cols-2 divide-x divide-rule border-b border-rule sm:grid-cols-4">
        {[
          { label: t("result.accuracy"), value: summary.accuracy, unit: "%", color: "text-ink" },
          { label: t("result.correct"), value: summary.correct, unit: countUnit, color: "text-correct" },
          { label: t("result.incorrect"), value: summary.incorrect, unit: countUnit, color: "text-wrong" },
          { label: t("result.timeout"), value: summary.timeout, unit: countUnit, color: "text-timeout" },
        ].map((item) => (
          <div key={item.label} className="px-3 py-3 first:pl-0">
            <dt className="text-[11px] text-muted">{item.label}</dt>
            <dd className={`mt-0.5 ${item.color}`}>
              <Figure value={item.value} unit={item.unit} size="sm" />
            </dd>
          </div>
        ))}
      </dl>

      <ShareResult
        label={t("result.shareTitle")}
        xLabel={t("result.shareX")}
        copyLabel={copied ? t("result.shareCopied") : t("result.shareCopy")}
        hint={t("result.shareHint")}
        previewLabel={t("result.sharePreview")}
        text={shareText}
        onCopy={handleCopy}
      />

      <section aria-label={t("result.perQuestion")} className="mt-6">
        <details className="border-y border-rule">
          <summary className="focus-ring cursor-pointer py-3 text-sm font-bold">
            {t("result.perQuestionCount", { count: stored.answers.length })}
          </summary>
          <p className="pb-2 text-xs text-muted">{t("result.perQuestion")}</p>
          <ol className="divide-y divide-rule">
            {stored.answers.map((item, index) => {
              const term = getQuestion(item.questionId);
              const elapsed = timingAvailable
                ? elapsedMsForAnswer(item.remainingMs, stored.timeLimitSec * 1000)
                : null;
              return (
                <li
                  key={`${item.questionId}-${index}`}
                  className="flex items-baseline justify-between gap-3 py-2 text-sm"
                >
                  <span>
                    <span className="instrument mr-2 text-xs text-muted">{index + 1}</span>
                    {term ? termName(locale, term) : item.questionId}
                  </span>
                  <span className="shrink-0 text-xs text-muted">
                    {item.outcome === "correct"
                      ? t("result.correct")
                      : item.outcome === "timeout"
                        ? t("result.timeout")
                        : t("result.incorrect")}
                    <span className="instrument ml-2 font-semibold text-ink">
                      {formatSeconds(elapsed)}
                      {elapsed !== null ? timeUnit : ""}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
          {!timingAvailable && <p className="pb-2 text-xs text-muted">{t("result.noTiming")}</p>}
        </details>
      </section>

      <section aria-label={t("result.wrongTerms")} className="mt-6">
        <div className="flex items-baseline justify-between gap-2 border-b border-ink pb-1">
          <h2 className="text-sm font-bold">{t("result.wrongTerms")}</h2>
          <span className="text-[11px] text-muted">
            {weak.length}
            {locale === "ja" ? "件" : ""}
          </span>
        </div>

        {weak.length === 0 ? (
          <p className="border-b border-rule py-4 text-sm text-correct">{t("result.allCorrect")}</p>
        ) : (
          <ul>
            {weak.slice(0, 20).map((item, index) => {
              const selected = item.selectedChoiceId ? getQuestion(item.selectedChoiceId) : null;
              return (
                <li key={`${item.question.id}-${index}`} className="border-b border-rule py-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-bold">
                      {termName(locale, item.question)}
                      {locale === "ja" ? (
                        <span className="ml-2 text-[11px] font-medium text-muted">
                          {item.question.nameEn}
                          {item.question.reading ? `（${item.question.reading}）` : ""}
                        </span>
                      ) : null}
                    </p>
                    <span
                      className={`instrument shrink-0 text-[11px] font-semibold ${
                        item.outcome === "timeout" ? "text-timeout" : "text-wrong"
                      }`}
                    >
                      {item.outcome === "timeout" ? t("result.timeout") : t("result.incorrect")}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted">
                    {selected ? termName(locale, selected) : t("result.noAnswer")}
                  </p>
                  <div className="mt-2 max-w-[38rem]">
                    <InstructionExample question={item.question} />
                  </div>
                </li>
              );
            })}
            {weak.length > 20 && (
              <li className="py-2 text-[11px] text-muted">
                {t("result.moreTerms", { count: weak.length - 20 })}
              </li>
            )}
          </ul>
        )}
      </section>

      <div className="mt-6 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => router.push(retryHref)}
          className="focus-ring flex items-baseline justify-between gap-3 bg-ink px-5 py-4 text-paper transition-colors hover:bg-ink-soft"
        >
          <span className="text-base font-bold">{t("result.retry")}</span>
          <span className="instrument text-[11px] text-paper/70">
            {stored.mode === "timeattack"
              ? `${60}${timeUnit}`
              : `${stored.questionCount}${countUnit} / ${stored.timeLimitSec}${timeUnit}`}
          </span>
        </button>
        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => router.push(reviewHref)}
            disabled={weak.length === 0}
            className="focus-ring flex items-baseline justify-between gap-2 border border-ink px-4 py-3 text-left text-sm font-bold transition-colors hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:border-rule-strong disabled:text-muted disabled:hover:bg-transparent disabled:hover:text-muted"
          >
            {t("result.review")}
            <span className="instrument text-[11px] opacity-70">
              {reviewIds.length}
              {countUnit}
            </span>
          </button>
          <Link
            prefetch={false}
            href="/"
            className="focus-ring border border-rule-strong px-4 py-3 text-sm font-bold transition-colors hover:border-ink"
          >
            {t("common.backHome")}
          </Link>
        </div>
      </div>
    </main>
  );
}
