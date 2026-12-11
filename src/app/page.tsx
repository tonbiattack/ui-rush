"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useHistory } from "@/lib/use-history";
import { useSettings, saveSettings, type Settings } from "@/lib/use-settings";
import { useDailyRecord } from "@/lib/use-daily";
import { dailyDateKey } from "@/lib/daily";
import { bestScoreFor, scoreKey, useBestScores } from "@/lib/use-best-scores";
import { dueCount, totalAnswered, weakQuestionIds, type History } from "@/lib/history";
import { CONFUSABLE_PAIRS, KEYBOARD_QUESTIONS, QUESTIONS } from "@/lib/questions";
import { PRACTICAL_CASES } from "@/lib/practical-cases";
import {
  QUESTION_COUNT_OPTIONS,
  TIME_LIMIT_OPTIONS,
  type QuizMode,
} from "@/lib/quiz";
import { BASE_POINTS, COMBO_BONUS_MAX, COMBO_STEP, SPEED_BONUS_MAX } from "@/lib/score";
import { useT } from "@/lib/use-locale";
import {
  ChoiceTile,
  Disclosure,
  Figure,
  Masthead,
  SectionHead,
  SpecRow,
} from "@/components/ui-kit";

const cx = (...values: Array<string | false | null | undefined>) =>
  values.filter(Boolean).join(" ");

/**
 * 日付が変わったことを知らせる購読。日付をまたいでタブを開いたままでも、
 * 戻ってきたときや1分ごとの再確認で「今日」が更新される。
 */
function subscribeToDayChange(onChange: () => void): () => void {
  const onVisible = () => {
    if (document.visibilityState === "visible") {
      onChange();
    }
  };
  const timer = window.setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onVisible);
  window.addEventListener("focus", onVisible);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onVisible);
    window.removeEventListener("focus", onVisible);
  };
}

function SettingOptions<T extends number>({
  options,
  value,
  onChange,
  suffix,
  label,
}: {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  suffix: string;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-2">
      {options.map((option) => (
        <ChoiceTile key={option} selected={value === option} onClick={() => onChange(option)}>
          <Figure value={option} unit={suffix} size="sm" />
        </ChoiceTile>
      ))}
    </div>
  );
}

function HistorySummary({ history, onClear }: { history: History; onClear: () => void }) {
  const t = useT();
  const [confirming, setConfirming] = useState(false);
  const answered = totalAnswered(history);
  const sum = (key: "correct" | "incorrect" | "timeout") =>
    Object.values(history.stats).reduce((total, stat) => total + stat[key], 0);

  return (
    <section aria-label={t("history.aria")} className="mt-8">
      <SectionHead
        title={t("history.title")}
        note={
          answered === 0 ? t("history.none") : t("history.count", { count: answered })
        }
      />
      {answered > 0 ? (
        <dl className="grid grid-cols-3 divide-x divide-rule border-b border-rule">
          {(
            [
              { key: "correct", label: t("history.correct"), color: "text-correct" },
              { key: "incorrect", label: t("history.incorrect"), color: "text-wrong" },
              { key: "timeout", label: t("history.timeout"), color: "text-timeout" },
            ] as const
          ).map((item) => (
            <div key={item.key} className="px-3 py-3 first:pl-0">
              <dt className="text-[11px] text-muted">{item.label}</dt>
              <dd className={cx("mt-0.5", item.color)}>
                <Figure value={sum(item.key)} size="sm" />
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="border-b border-rule py-3 text-sm text-muted">{t("history.empty")}</p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        <Link prefetch={false} href="/terms" className="focus-ring font-bold underline underline-offset-4">
          {t("history.openTerms")}
        </Link>
        <Link prefetch={false} href="/dictionary" className="focus-ring text-muted underline underline-offset-4 hover:text-ink">
          {t("history.dictionary")}
        </Link>
        {answered > 0 && !confirming && (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="focus-ring text-muted underline underline-offset-4 hover:text-wrong"
          >
            {t("history.clear")}
          </button>
        )}
        {confirming && (
          <span className="flex flex-wrap items-center gap-2 text-wrong">
            {t("history.confirm")}
            <button
              type="button"
              onClick={() => {
                onClear();
                setConfirming(false);
              }}
              className="focus-ring border border-wrong bg-wrong px-2 py-1 font-bold text-paper"
            >
              {t("history.delete")}
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="focus-ring underline underline-offset-4"
            >
              {t("history.cancel")}
            </button>
          </span>
        )}
      </div>
    </section>
  );
}

export default function HomePage() {
  const router = useRouter();
  const t = useT();
  const { history, clear } = useHistory();
  const settings = useSettings();

  // 設定は1つのまとまりとして持つ。3つに分けると、同じ描画内で複数押したときに
  // 古い値で上書きされる（連打で設定が戻る）。
  const [overrides, setOverrides] = useState<Partial<Settings>>({});
  const timeLimitSec = overrides.time ?? settings.time;
  const questionCount = overrides.count ?? settings.count;
  const revealMode = overrides.reveal ?? settings.reveal;

  const weakCount = useMemo(() => weakQuestionIds(history).length, [history]);
  const reviewDue = useMemo(() => dueCount(history), [history]);
  const best = useBestScores();
  const normalBest = bestScoreFor(best, scoreKey("normal", questionCount, timeLimitSec));
  const daily = useDailyRecord();

  // 日付は端末のローカル時刻で決める。ビルド時の日付を焼き込まないよう、
  // サーバー側は null、クライアント側だけ実際の日付を返す。
  const todayKey = useSyncExternalStore(subscribeToDayChange, dailyDateKey, () => null);
  const todayResult = todayKey ? daily.days[todayKey] : undefined;

  // 直前の状態を関数形式で受け取るので、連続で押しても取りこぼさない。
  const update = (patch: Partial<Settings>) =>
    setOverrides((previous) => ({
      time: patch.time ?? previous.time ?? settings.time,
      count: patch.count ?? previous.count ?? settings.count,
      reveal: patch.reveal ?? previous.reveal ?? settings.reveal,
    }));

  // 変更を保存する。描画のたびに走らせず、設定が変わったときだけ書く。
  useEffect(() => {
    if (Object.keys(overrides).length === 0) {
      return;
    }
    saveSettings({
      time: overrides.time ?? settings.time,
      count: overrides.count ?? settings.count,
      reveal: overrides.reveal ?? settings.reveal,
    });
  }, [overrides, settings.time, settings.count, settings.reveal]);

  const start = (mode: QuizMode) => {
    const count = mode === "confusable" ? CONFUSABLE_PAIRS.length * 2 : questionCount;
    router.push(`/quiz?count=${count}&time=${timeLimitSec}&mode=${mode}&reveal=${revealMode}`);
  };

  const startDaily = () => {
    // 出題内容は日付だけで決まる。URLの count/time は表示用で、セッション側は固定値を使う。
    router.push(`/quiz?mode=daily&count=10&time=5&reveal=${revealMode}`);
  };

  const revealLabel =
    revealMode === "auto" ? t("reveal.auto") : t("reveal.manual");

  return (
    <main className="flex flex-1 flex-col">
      <Masthead
        right={<span className="instrument">{t("common.termsCount", { count: QUESTIONS.length })}</span>}
      />

      <section className="border-b border-ink pb-5">
        <h1 className="text-[clamp(1.45rem,4.6vw,2.4rem)] font-bold leading-[1.3] tracking-tight">
          {t("home.title")}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t("home.lead")}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t("home.lead2")}</p>
      </section>

      {/* 開始導線は最初の画面に置く。設定と決まりごとは下へ退避する。 */}
      <div className="mt-5 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => start("normal")}
          className="focus-ring flex items-baseline justify-between gap-3 bg-ink px-5 py-4 text-left text-paper transition-colors hover:bg-ink-soft"
        >
          <span className="text-base font-bold">{t("home.start")}</span>
          <span className="instrument text-xs text-paper/70">
            {t("home.startMeta", { count: questionCount, time: timeLimitSec })}
            {normalBest > 0 ? t("home.bestSuffix", { best: normalBest }) : ""}
          </span>
        </button>

        {/* 毎日同じ10問を出す導線。日付が変わると問題も入れ替わる。 */}
        <section aria-label={t("home.daily.title")} className="border border-ink bg-surface px-4 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <div>
              <h2 className="text-sm font-bold">
                {t("home.daily.title")}
                {todayKey && (
                  <span className="instrument ml-2 text-[11px] font-medium text-muted">{todayKey}</span>
                )}
              </h2>
              <p className="mt-0.5 text-[11px] leading-snug text-muted">{t("home.daily.desc")}</p>
            </div>
            <button
              type="button"
              onClick={startDaily}
              className="focus-ring border border-ink bg-ink px-4 py-2 text-xs font-bold text-paper transition-colors hover:bg-ink-soft"
            >
              {todayResult ? t("home.daily.again") : t("home.daily.start")}
            </button>
          </div>
          <p className="mt-2 border-t border-rule pt-2 text-[11px] text-ink-soft">
            {todayResult
              ? t("home.daily.today", {
                  correct: todayResult.correct,
                  total: todayResult.total,
                  score: todayResult.score,
                })
              : t("home.daily.notPlayed")}
            {daily.best && (
              <span className="ml-2 text-muted">
                {t("home.daily.best", { best: daily.best.score })}
              </span>
            )}
          </p>
          <p className="mt-0.5 text-[10px] text-muted">{t("home.daily.note")}</p>
        </section>

        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => start("reverse")}
            className="focus-ring flex flex-col items-start gap-0.5 border border-ink bg-surface px-4 py-3 text-left transition-colors hover:bg-ink hover:text-paper"
          >
            <span className="text-sm font-bold">{t("mode.reverse")}</span>
            <span className="text-[11px] opacity-70">
              {t("home.reverse.desc", { count: questionCount })}
            </span>
          </button>
          <button
            type="button"
            onClick={() => start("practical")}
            className="focus-ring flex flex-col items-start gap-0.5 border border-ink bg-surface px-4 py-3 text-left transition-colors hover:bg-ink hover:text-paper"
          >
            <span className="text-sm font-bold">{t("mode.practical")}</span>
            <span className="text-[11px] opacity-70">
              {t("home.practical.desc", { count: PRACTICAL_CASES.length })}
            </span>
          </button>
          <button
            type="button"
            onClick={() => start("confusable")}
            className="focus-ring flex flex-col items-start gap-0.5 border border-ink bg-surface px-4 py-3 text-left transition-colors hover:bg-ink hover:text-paper"
          >
            <span className="text-sm font-bold">{t("mode.confusable")}</span>
            <span className="text-[11px] opacity-70">
              {t("home.confusable.desc", { count: CONFUSABLE_PAIRS.length * 2 })}
            </span>
          </button>
          <button
            type="button"
            onClick={() => start("keyboard")}
            className="focus-ring flex flex-col items-start gap-0.5 border border-rule-strong bg-surface px-4 py-3 text-left transition-colors hover:border-ink"
          >
            <span className="text-sm font-bold">{t("mode.keyboard")}</span>
            <span className="text-[11px] opacity-70">
              {t("home.keyboard.desc", { count: KEYBOARD_QUESTIONS.length })}
            </span>
          </button>
          <button
            type="button"
            onClick={() => start("spotlight")}
            className="focus-ring flex flex-col items-start gap-0.5 border border-rule-strong bg-surface px-4 py-3 text-left transition-colors hover:border-ink"
          >
            <span className="text-sm font-bold">{t("mode.spotlight")}</span>
            <span className="text-[11px] opacity-70">{t("home.spotlight.desc")}</span>
          </button>
          <button
            type="button"
            onClick={() => start("timeattack")}
            className="focus-ring flex flex-col items-start gap-0.5 border border-rule-strong bg-surface px-4 py-3 text-left transition-colors hover:border-ink"
          >
            <span className="text-sm font-bold">{t("mode.timeattack")}</span>
            <span className="text-[11px] opacity-70">
              {t("home.timeattack.desc")}
              {best.timeAttack > 0 ? t("home.timeattack.best", { best: best.timeAttack }) : ""}
            </span>
          </button>
          <button
            type="button"
            onClick={() => start("review")}
            disabled={weakCount === 0}
            className="focus-ring flex flex-col items-start gap-0.5 border border-rule-strong bg-surface px-4 py-3 text-left transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span className="text-sm font-bold">{t("mode.review")}</span>
            <span className="text-[11px] opacity-70">
              {weakCount === 0
                ? t("home.review.empty")
                : t("home.review.count", { count: weakCount })}
            </span>
          </button>
          <button
            type="button"
            onClick={() => start("spaced")}
            disabled={reviewDue === 0}
            className="focus-ring flex flex-col items-start gap-0.5 border border-rule-strong bg-surface px-4 py-3 text-left transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-45 sm:col-span-2"
          >
            <span className="text-sm font-bold">{t("mode.spaced")}</span>
            <span className="text-[11px] opacity-70">
              {reviewDue === 0
                ? t("home.spaced.empty")
                : t("home.spaced.count", { count: reviewDue })}
            </span>
          </button>
        </div>
      </div>

      <section aria-label={t("home.settings.title")} className="mt-6">
        <Disclosure
          title={t("home.settings.title")}
          note={t("home.settings.note", {
            count: questionCount,
            time: timeLimitSec,
            reveal: revealLabel,
          })}
        >
          <SpecRow label={t("home.settings.time")} hint={t("home.settings.timeHint")}>
            <SettingOptions
              options={TIME_LIMIT_OPTIONS}
              value={timeLimitSec}
              onChange={(value) => update({ time: value })}
              suffix={t("common.seconds")}
              label={t("home.settings.time")}
            />
          </SpecRow>
          <SpecRow label={t("home.settings.count")} hint={t("home.settings.countHint")}>
            <SettingOptions
              options={QUESTION_COUNT_OPTIONS}
              value={questionCount}
              onChange={(value) => update({ count: value })}
              suffix={t("common.questions")}
              label={t("home.settings.count")}
            />
          </SpecRow>
          <SpecRow label={t("home.settings.reveal")} hint={t("home.settings.revealHint")}>
            <div role="group" aria-label={t("home.settings.reveal")} className="flex gap-2">
              <ChoiceTile
                selected={revealMode === "manual"}
                onClick={() => update({ reveal: "manual" })}
              >
                {t("reveal.manual")}
              </ChoiceTile>
              <ChoiceTile
                selected={revealMode === "auto"}
                onClick={() => update({ reveal: "auto" })}
              >
                {t("reveal.autoShort")}
              </ChoiceTile>
            </div>
          </SpecRow>
        </Disclosure>

        <Disclosure title={t("home.scoring.title")} note={t("home.scoring.note")}>
          <dl className="grid grid-cols-3 divide-x divide-rule border-b border-rule">
            {[
              {
                label: t("score.correct"),
                value: BASE_POINTS,
                unit: t("common.points"),
                note: t("score.correctNote"),
              },
              {
                label: t("score.speed"),
                value: `+0〜${SPEED_BONUS_MAX}`,
                unit: t("common.points"),
                note: t("score.speedNote"),
              },
              {
                label: t("score.combo"),
                value: `+${COMBO_STEP}〜`,
                unit: t("common.points"),
                note: t("score.comboNote", { max: COMBO_BONUS_MAX }),
              },
            ].map((item) => (
              <div key={item.label} className="px-3 py-3 first:pl-0">
                <dt className="text-[11px] text-muted">{item.label}</dt>
                <dd className="mt-0.5">
                  <Figure value={item.value} unit={item.unit} size="sm" />
                </dd>
                <p className="mt-0.5 text-[10px] leading-snug text-muted">{item.note}</p>
              </div>
            ))}
          </dl>
          <p className="mt-2 max-w-[46ch] text-[11px] leading-relaxed text-muted">
            {t("home.scoring.body")}
          </p>
        </Disclosure>

        <Disclosure
          title={t("home.contents.title")}
          note={t("home.contents.note", {
            terms: QUESTIONS.length,
            keys: KEYBOARD_QUESTIONS.length,
          })}
        >
          <dl className="grid max-w-lg grid-cols-2 divide-x divide-rule border-y border-rule sm:grid-cols-4">
            {[
              {
                value: String(QUESTIONS.length),
                unit: t("common.terms"),
                label: t("contents.terms"),
              },
              { value: "3–8", unit: t("common.seconds"), label: t("contents.limit") },
              {
                value: String(KEYBOARD_QUESTIONS.length),
                unit: t("common.questions"),
                label: t("contents.keyboard"),
              },
              {
                value: String(best.timeAttack),
                unit: t("common.questions"),
                label: t("contents.best"),
              },
            ].map((item) => (
              <div key={item.label} className="px-3 py-2 first:pl-0">
                <dt className="text-[10px] text-muted">{item.label}</dt>
                <dd className="mt-0.5">
                  <Figure value={item.value} unit={item.unit} size="sm" />
                </dd>
              </div>
            ))}
          </dl>
        </Disclosure>
      </section>

      <HistorySummary history={history} onClear={clear} />

      <p className="mt-auto pt-8 text-[11px] text-muted">
        {t("footer.local")}
        <span className="whitespace-nowrap">
          {" · "}
          <a
            className="underline underline-offset-2 hover:text-foreground"
            href="https://tonbiattack.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="他のアプリを見る（新しいタブで開きます）"
          >
            {t("footer.moreApps")}
            <span aria-hidden="true"> ↗</span>
          </a>
        </span>
      </p>
    </main>
  );
}
