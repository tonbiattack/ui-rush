"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { SpecimenFrame, Stamp } from "@/components/ui-kit";
import { UiDemo } from "@/components/ui-demos";
import { matchesQuestion, useSpeech } from "@/lib/use-speech";
import { getHistorySnapshot, useHistory } from "@/lib/use-history";
import { dueQuestionIds, weakQuestionIds } from "@/lib/history";
import { markOnboarded, useOnboarding } from "@/lib/use-onboarding";
import { saveResult } from "@/lib/result-storage";
import { recordDailyResult } from "@/lib/use-daily";
import {
  COMBO_BONUS_MAX,
  COMBO_STEP,
  currentStreak,
  elapsedMsForAnswer,
  formatSeconds,
  potentialScore,
  scoreForAnswer,
  summarizeScore,
  summarizeTiming,
} from "@/lib/score";
import { DistinctionNote, InstructionExample } from "@/components/term-detail";
import { getQuestion } from "@/lib/questions";
import { useLocale, useT } from "@/lib/use-locale";
import { getPracticalCase, practicalText, termDescription, termName, termReversePrompt } from "@/lib/term-text";
import type { MessageKey } from "@/lib/messages";
import {
  advance,
  createConfusableSession,
  createKeyboardSession,
  createPracticalSession,
  createQuizSession,
  createReverseSession,
  createSpacedSession,
  createTimeAttackSession,
  createDailySession,
  currentQuestion,
  remainingMs,
  remainingSessionMs,
  startQuiz,
  submitAnswer,
  tick,
  TIME_ATTACK_MS,
  timeLimitMs,
  type QuestionCount,
  type QuizMode,
  type QuizSession,
  type QuizState,
  type RevealMode,
  type TimeLimitSec,
} from "@/lib/quiz";

/** モード名。ヘッダーの表示に使う。 */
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

const DemoPanel = memo(function DemoPanel({ demoType }: { demoType: string }) {
  return <UiDemo demoType={demoType} />;
});

const CHOICE_KEYS = ["1", "2", "3", "4"];
const TICK_INTERVAL_MS = 100;

/** 得点は4桁までなので、桁区切りだけ自前で入れる（ロケール依存を避ける）。 */
function formatPoints(value: number): string {
  return String(Math.max(0, Math.round(value))).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function timerTone(ratio: number): string {
  if (ratio > 0.5) {
    return "bg-ink";
  }
  if (ratio > 0.2) {
    return "bg-timeout";
  }
  return "bg-wrong";
}

export interface QuizClientProps {
  questionCount: QuestionCount;
  timeLimitSec: TimeLimitSec;
  mode: QuizMode;
  /** 正誤表示後の進め方（manual: 待機 / auto: 5秒で自動）。 */
  revealMode: RevealMode;
  /** 復習モードで出題する問題ID（結果画面からの復習で使用）。未指定なら履歴の苦手問題。 */
  reviewIds?: string[];
}

/** 復習セッションを作る。対象が無ければ null。 */
function createReviewSession(
  questionCount: QuestionCount,
  timeLimitSec: TimeLimitSec,
  revealMode: RevealMode,
  reviewIds?: string[],
): QuizSession | null {
  const ids = reviewIds?.length ? reviewIds : weakQuestionIds(getHistorySnapshot());
  const knownIds = ids.filter((id) => getQuestion(id) !== undefined);
  if (knownIds.length === 0) {
    return null;
  }
  return createQuizSession({
    questionCount: Math.min(questionCount, knownIds.length),
    timeLimitSec,
    mode: "review",
    revealMode,
    questionIds: knownIds,
  });
}

/** 間隔反復の復習セッションを作る。期限が来た問題が無ければ null。 */
function createSpacedReviewSession(
  questionCount: QuestionCount,
  timeLimitSec: TimeLimitSec,
  revealMode: RevealMode,
  reviewIds?: string[],
): QuizSession | null {
  const ids = reviewIds?.length ? reviewIds : dueQuestionIds(getHistorySnapshot());
  const knownIds = ids.filter((id) => getQuestion(id) !== undefined);
  if (knownIds.length === 0) {
    return null;
  }
  return createSpacedSession({
    questionCount: Math.min(questionCount, knownIds.length),
    timeLimitSec,
    revealMode,
    questionIds: knownIds,
  });
}

/** クイズ本体。クライアントでのみ描画する（タイマー基準をブラウザの実時間に固定するため）。 */
export function QuizClient({
  questionCount,
  timeLimitSec,
  mode,
  revealMode,
  reviewIds,
}: QuizClientProps) {
  const router = useRouter();
  const locale = useLocale();
  const t = useT();
  const { addAnswers } = useHistory();
  // 初回だけ、得点の読み方を1問目のうちに伝える（別画面のチュートリアルは挟まない）。
  const showOnboarding = useOnboarding();

  // セッションと開始時刻は初回レンダリング時に一度だけ確定する。
  const [session] = useState<QuizSession | null>(() => {
    if (mode === "review") {
      return createReviewSession(questionCount, timeLimitSec, revealMode, reviewIds);
    }
    if (mode === "spaced") {
      return createSpacedReviewSession(questionCount, timeLimitSec, revealMode, reviewIds);
    }
    if (mode === "confusable") {
      // 出題数は「ペア数×2」で受け取る。
      return createConfusableSession({
        timeLimitSec,
        revealMode,
        pairCount: Math.max(1, Math.floor(questionCount / 2)),
      });
    }
    if (mode === "reverse") {
      return createReverseSession({ questionCount, timeLimitSec, revealMode });
    }
    if (mode === "practical") {
      return createPracticalSession({ questionCount, timeLimitSec, revealMode });
    }
    if (mode === "keyboard") {
      return createKeyboardSession({ questionCount, timeLimitSec, revealMode });
    }
    if (mode === "timeattack") {
      return createTimeAttackSession({ revealMode });
    }
    if (mode === "daily") {
      // 問題数と制限時間は日付から決まる固定値なので、URLの指定は使わない。
      return createDailySession({ revealMode });
    }
    return createQuizSession({ questionCount, timeLimitSec, mode, revealMode });
  });
  const [state, setState] = useState<QuizState | null>(() =>
    session ? startQuiz(session, performance.now()) : null,
  );
  const stateRef = useRef<QuizState | null>(state);
  const [now, setNow] = useState(() => performance.now());

  const applyState = useCallback((next: QuizState) => {
    stateRef.current = next;
    setState(next);
  }, []);

  // 実時間ベースのタイマー。タブが裏に回っても復帰時に締切から追いつく。
  useEffect(() => {
    if (!session) {
      return;
    }
    const step = () => {
      const current = performance.now();
      setNow(current);
      const previous = stateRef.current;
      if (previous) {
        const next = tick(previous, current);
        if (next !== previous) {
          applyState(next);
        }
      }
    };
    step();
    const timer = window.setInterval(step, TICK_INTERVAL_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        step();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [session, applyState]);

  // 決着した問題だけを1問1回履歴へ積む（途中終了しても、答えた分は学習履歴に残す）。
  const recordedRef = useRef(0);
  useEffect(() => {
    if (!state) {
      return;
    }
    if (state.answers.length > recordedRef.current) {
      addAnswers(state.answers.slice(recordedRef.current));
      recordedRef.current = state.answers.length;
    }
  }, [state, addAnswers]);

  // 全問終了で結果画面へ。結果はタブ内にだけ保存して渡す。
  const finishedRef = useRef(false);
  useEffect(() => {
    if (!state || !session || state.phase !== "finished" || finishedRef.current) {
      return;
    }
    finishedRef.current = true;
    const finalScore = summarizeScore(state.answers, timeLimitMs(session.timeLimitSec));
    const dailyDateKey = session.dailyDateKey;
    saveResult({
      mode: session.mode,
      timeLimitSec: session.timeLimitSec,
      revealMode: session.revealMode,
      questionCount: session.questions.length,
      answers: state.answers,
      questionIds: session.questions.map((question) => question.questionId),
      elapsedMs: performance.now() - state.startedAt,
      score: finalScore.total,
      maxCombo: finalScore.maxCombo,
      dailyDateKey,
    });
    if (dailyDateKey) {
      // 同じ日付の結果は上書きし、自己ベストはスコアが上回ったときだけ更新する。
      recordDailyResult(dailyDateKey, {
        score: finalScore.total,
        correct: state.answers.filter((item) => item.outcome === "correct").length,
        total: session.questions.length,
      });
    }
    router.replace("/result");
  }, [state, session, router]);

  const question = state ? currentQuestion(state) : null;
  const questionData = question ? getQuestion(question.questionId) : undefined;
  const answer = state && state.phase === "revealed" ? state.answers.at(-1) : undefined;
  const answering = state?.phase === "answering";

  const handleAnswer = useCallback(
    (choiceId: string) => {
      const previous = stateRef.current;
      if (!previous) {
        return;
      }
      const next = submitAnswer(previous, choiceId, performance.now());
      if (next !== previous) {
        applyState(next);
        setNow(performance.now());
      }
    },
    [applyState],
  );

  // 音声で答えたとき、聞き取れた名称に一致する選択肢を選ぶ。
  const handleSpoken = useCallback(
    (transcript: string) => {
      const previous = stateRef.current;
      if (!previous || previous.phase !== "answering") {
        return;
      }
      const current = previous.session.questions[previous.index];
      const match = current?.choices
        .map((choiceId) => getQuestion(choiceId))
        .find((choice) => choice && matchesQuestion(transcript, choice));
      if (match) {
        handleAnswer(match.id);
      }
    },
    [handleAnswer],
  );

  const speech = useSpeech(handleSpoken);

  // 解説を読み終えたら次へ。タイマーはここから計り直す。
  const handleAdvance = useCallback(() => {
    const previous = stateRef.current;
    if (!previous || previous.phase !== "revealed") {
      return;
    }
    const next = advance(previous, performance.now());
    if (next !== previous) {
      applyState(next);
      setNow(performance.now());
    }
  }, [applyState]);

  const showingExplanation = state?.phase === "revealed";
  const isLastQuestion = Boolean(
    state && state.index >= state.session.questions.length - 1,
  );

  // 回答したら判定へ視線を移す。スクロール位置だけを動かし、演出は加えない。
  const verdictRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!showingExplanation) {
      return;
    }
    const node = verdictRef.current;
    if (!node) {
      return;
    }
    const rect = node.getBoundingClientRect();
    // 既に画面内に見えているなら何もしない。
    if (rect.top < window.innerHeight * 0.7) {
      return;
    }
    node.scrollIntoView({ block: "start", behavior: "auto" });
  }, [showingExplanation, state?.index]);

  // PCでは数字キー1〜4で回答、Enter / Space で次へ。
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT", "OPTION"].includes(target.tagName))
      ) {
        return;
      }
      // ボタンやリンク上でのEnter/Spaceはブラウザ標準の押下に任せる（二重送りを防ぐ）。
      // ただし無効化された選択肢（回答後にdisabledになる）では標準動作が無いので自前で進める。
      const interactive = target?.closest?.(
        'button, a, [role="button"], [role="menuitem"], [role="switch"], [role="tab"]',
      ) as HTMLElement | null;
      const nativeHandlesIt = Boolean(interactive) && !interactive?.hasAttribute("disabled");
      if (nativeHandlesIt && (event.key === "Enter" || event.key === " ")) {
        return;
      }
      const current = stateRef.current;
      if (!current) {
        return;
      }
      if (
        current.phase === "revealed" &&
        (event.key === "Enter" || event.key === " " || event.key === "ArrowRight")
      ) {
        event.preventDefault();
        handleAdvance();
        return;
      }
      const index = CHOICE_KEYS.indexOf(event.key);
      if (index < 0 || current.phase !== "answering") {
        return;
      }
      const choiceId = current.session.questions[current.index]?.choices[index];
      if (!choiceId) {
        return;
      }
      event.preventDefault();
      handleAnswer(choiceId);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleAnswer, handleAdvance]);

  if (!session) {
    const spaced = mode === "spaced";
    return (
      <main className="flex flex-1 flex-col">
        <h1 className="text-xl font-bold">
          {t(spaced ? "quiz.emptySpacedTitle" : "quiz.emptyWeakTitle")}
        </h1>
        <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-ink-soft">
          {t(spaced ? "quiz.emptySpacedBody" : "quiz.emptyWeakBody")}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            prefetch={false}
            href={`/quiz?count=${questionCount}&time=${timeLimitSec}&mode=normal&reveal=${revealMode}`}
            className="focus-ring bg-ink px-5 py-3 text-sm font-bold text-paper"
          >
            {t("quiz.emptyStart")}
          </Link>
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

  if (!state || !question || !questionData) {
    return (
      <main className="flex flex-1 items-center justify-center">
        <p role="status" className="instrument text-sm text-muted">
          {t("quiz.preparing")}
        </p>
      </main>
    );
  }

  const limitMs = timeLimitMs(session.timeLimitSec);
  const liveRemaining = answering
    ? remainingMs(state, now)
    : (answer?.remainingMs ?? 0);
  const ratio = Math.max(0, Math.min(1, liveRemaining / limitMs));
  const answeredCorrectly = answer?.outcome === "correct";
  const timedOut = answer?.outcome === "timeout";
  const selected = answer?.selectedChoiceId ?? null;

  // 得点。出題中は「いま正解したら何点か」をライブで見せ、時間とともに減らす。
  // 回答後は確定した内訳を出す。連続正解は「この回答より前」の連続数で数える。
  const settledAnswers = answer ? state.answers.slice(0, -1) : state.answers;
  const streakBefore = currentStreak(settledAnswers);
  const earned = answer
    ? scoreForAnswer({
        outcome: answer.outcome,
        remainingMs: answer.remainingMs,
        limitMs,
        streakBefore,
      })
    : null;
  const potential = answering
    ? potentialScore(liveRemaining, limitMs, streakBefore)
    : null;
  // 得点は回答した瞬間に増える（数字が跳ねるのを見せる）。
  const scoreBefore = summarizeScore(settledAnswers, limitMs).total;
  const runningScore = scoreBefore + (earned?.total ?? 0);
  // 表示は「回答後の連続数」。正解なら1つ増え、誤答なら0に戻る。
  const comboShown = answer ? (answeredCorrectly ? streakBefore + 1 : 0) : streakBefore;
  const comboActive = comboShown > 0;
  const comboAtMax = comboShown * COMBO_STEP >= COMBO_BONUS_MAX;
  const wonCombo = Boolean(answer && answeredCorrectly && comboShown >= 2);

  // 解答時間。出題中は経過をそのまま数え、回答後は確定値を出す。
  const elapsedMs = answering
    ? Math.max(0, limitMs - liveRemaining)
    : answer
      ? elapsedMsForAnswer(answer.remainingMs, limitMs)
      : 0;
  const priorTiming = summarizeTiming(settledAnswers, limitMs);
  const timing = summarizeTiming(state.answers, limitMs);
  // 誤答は最速記録と比較しない。正解した問題の中での最速を示す。
  const isPersonalBest =
    answeredCorrectly &&
    priorTiming.fastestMs !== null &&
    elapsedMs < priorTiming.fastestMs;
  const autoRevealRemainingMs =
    showingExplanation && state.revealDeadline !== null
      ? Math.max(0, state.revealDeadline - now)
      : null;
  // タイムアタックはセッション全体の残り時間を主役にする。
  const sessionRemaining = remainingSessionMs(state, now);
  const isTimeAttack = sessionRemaining !== null;
  const practical = practicalText(locale, question.caseId);
  const practicalCase = question.caseId ? getPracticalCase(question.caseId) : undefined;
  const caseReason = practical?.reason ?? practicalCase?.reason;
  const caseReasons = practical?.distractorReasons ?? practicalCase?.distractorReasons;
  const promptText =
    practical?.prompt ??
    practicalCase?.prompt ??
    (session.mode === "reverse" || session.mode === "spaced"
      ? termReversePrompt(locale, questionData)
      : null);
  const name = termName(locale, questionData);

  return (
    <main className="flex flex-1 flex-col">
      <h1 className="sr-only">UI Rush</h1>

      {/* 計器レール: 進捗・残り時間・脱出。細い罫線だけで区切る。 */}
      <header className="mb-4 border-b border-ink pb-2">
        <div className="flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-3">
            <p className="instrument text-base font-semibold">
              {String(state.index + 1).padStart(2, "0")}
              <span className="text-muted"> / {state.session.questions.length}</span>
            </p>
            <p className="text-xs text-muted">
              {t(MODE_KEYS[session.mode])}
              {isTimeAttack
                ? ` · ${t("quiz.limitEach", { count: session.timeLimitSec })}`
                : ` · ${t("quiz.limit", { count: session.timeLimitSec })}`}
            </p>
          </div>
          <Link
            prefetch={false}
            href="/"
            className="focus-ring text-xs text-muted underline underline-offset-4 hover:text-ink"
          >
            {t("quiz.cancel")}
          </Link>
        </div>

        <div className="mt-2 flex items-end gap-4">
          <p
            role="timer"
            data-testid="remaining-seconds"
            aria-label={t("quiz.remainingAria", {
              sec: ((isTimeAttack ? (sessionRemaining ?? 0) : liveRemaining) / 1000).toFixed(1),
            })}
            className={`instrument shrink-0 text-5xl font-semibold leading-none ${
              showingExplanation ? "text-muted" : "text-ink"
            }`}
          >
            {((isTimeAttack ? (sessionRemaining ?? 0) : liveRemaining) / 1000).toFixed(1)}
            <span className="ml-1 text-sm font-medium text-muted">{t("common.seconds")}</span>
          </p>
          <div className="flex flex-1 flex-col gap-1 pb-1">
            <div
              role="progressbar"
              aria-label={
                isTimeAttack ? t("quiz.sessionRemainingAria") : t("quiz.remainingAria", { sec: "" })
              }
              aria-valuemin={0}
              aria-valuemax={isTimeAttack ? 60 : session.timeLimitSec}
              aria-valuenow={Number(
                ((isTimeAttack ? (sessionRemaining ?? 0) : liveRemaining) / 1000).toFixed(1),
              )}
              className="h-1.5 overflow-hidden bg-rule"
            >
              <div
                className={`h-full ${isTimeAttack ? "bg-ink" : timerTone(ratio)}`}
                style={{
                  width: `${
                    isTimeAttack
                      ? ((sessionRemaining ?? 0) / TIME_ATTACK_MS) * 100
                      : ratio * 100
                  }%`,
                }}
              />
            </div>
            <p
              data-testid="timer-status"
              className="min-h-5 text-xs leading-5 text-muted"
            >
              {isTimeAttack
                ? t("quiz.timeAttackCorrect", {
                    count: state.answers.filter((item) => item.outcome === "correct").length,
                  })
                : showingExplanation
                  ? session.revealMode === "auto"
                    ? t("quiz.timerStopAuto")
                    : session.mode === "confusable"
                      ? t("quiz.timerStopConfusable")
                      : t("quiz.timerStopManual")
                  : " "}
            </p>
          </div>
        </div>

        {/* 得点レール: 速く答えるほど増える点、解答秒数、連続正解の伸びを並べる。 */}
        <dl className="mt-2 grid grid-cols-4 divide-x divide-rule border-t border-rule pt-2">
          <div className="pr-2">
            <dt className="text-[11px] leading-tight text-muted">{t("quiz.scoreLabel")}</dt>
            <dd
              data-testid="running-score"
              className="instrument mt-1 text-xl font-semibold leading-none"
            >
              <span key={`running-${state.index}-${runningScore}`} className="score-pop inline-block">
                {formatPoints(runningScore)}
              </span>
            </dd>
          </div>
          <div className="px-2">
            <dt className="text-[11px] leading-tight text-muted">
              {showingExplanation ? t("quiz.scoreThis") : t("quiz.scorePotential")}
            </dt>
            <dd
              data-testid="question-score"
              className={`instrument mt-1 text-xl font-semibold leading-none ${
                earned
                  ? earned.total > 0
                    ? "text-correct"
                    : "text-wrong"
                  : "text-ink"
              }`}
            >
              <span key={`earned-${state.index}`} className={earned ? "score-pop inline-block" : "inline-block"}>
                {earned
                  ? earned.total > 0
                    ? `+${formatPoints(earned.total)}`
                    : "0"
                  : formatPoints(potential?.total ?? 0)}
              </span>
            </dd>
          </div>
          <div className="px-2">
            <dt className="text-[11px] leading-tight text-muted">
              {showingExplanation ? t("quiz.answerTimeLabel") : t("quiz.scoreElapsed")}
            </dt>
            <dd className="mt-1 flex items-baseline gap-1">
              <span
                data-testid="elapsed-seconds"
                className={`instrument text-xl font-semibold leading-none ${
                  isPersonalBest ? "text-correct" : "text-ink"
                }`}
              >
                {formatSeconds(elapsedMs)}
              </span>
              <span className="text-[11px] text-muted">{t("common.seconds")}</span>
            </dd>
          </div>
          <div className="pl-2">
            <dt className="text-[11px] leading-tight text-muted">{t("quiz.scoreStreak")}</dt>
            <dd className="mt-1 flex items-baseline gap-1">
              <span
                data-testid="combo-count"
                className={`instrument text-xl font-semibold leading-none ${
                  comboActive ? "text-correct" : "text-muted"
                }`}
              >
                <span
                  key={`combo-${state.index}-${comboShown}`}
                  className={`inline-block ${answer && answeredCorrectly && comboShown >= 2 ? "combo-pop" : ""}`}
                >
                  {comboShown}
                </span>
              </span>
              <span className="text-[11px] text-muted">
                {comboAtMax ? t("quiz.scoreMax") : t("quiz.scorePerQuestion", { points: COMBO_STEP })}
              </span>
            </dd>
          </div>
        </dl>

        {/* 初回だけ、得点の読み方を本編の1問目に重ねて伝える。閉じる操作は要らない。 */}
        {showOnboarding && state.index === 0 && !answer && (
          <p
            data-testid="onboarding-note"
            className="mt-2 border-l-2 border-l-ink bg-surface px-2 py-1.5 text-xs leading-relaxed text-ink-soft"
          >
            {t("quiz.onboardingBody")}
            <button
              type="button"
              onClick={markOnboarded}
              className="focus-ring ml-2 font-bold underline underline-offset-4"
            >
              {t("quiz.onboardingOk")}
            </button>
          </p>
        )}
      </header>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        {/* 標本ステージ: 画面で唯一明るい物体。 */}
        <section aria-label={t("quiz.demoAria")}>
          {/* 誤答のときだけ枠ごと小さく揺らす。判子とは別の要素にして transform の競合を避ける。
              key は付けない。付けるとデモが作り直され、操作していた状態が消える。 */}
          <div className={answer && !answeredCorrectly ? "shake-sm" : undefined}>
            <div className="relative">
              <SpecimenFrame
                label={promptText ? t("quiz.specimenRequirement") : t("quiz.specimenDemo")}
                footer={
                  <p className="text-xs text-muted">
                    {session.mode === "confusable"
                      ? t("quiz.footerConfusable")
                      : session.mode === "reverse" || session.mode === "spaced"
                        ? t("quiz.footerReverse")
                        : session.mode === "practical"
                          ? t("quiz.footerPracticalHint")
                          : session.mode === "keyboard"
                            ? t("quiz.footerKeyboardHint")
                            : t("quiz.footerNormal")}
                  </p>
                }
              >
                {promptText ? (
                  <div className="flex min-h-44 flex-col justify-center gap-3 sm:min-h-52">
                    <p className="text-base font-bold leading-relaxed sm:text-lg">
                      {promptText}
                    </p>
                    {answer ? (
                      <div className="border border-rule bg-surface p-2">
                        <DemoPanel key={question.questionId} demoType={questionData.demoType} />
                      </div>
                    ) : (
                      <p className="text-xs text-muted">{t("quiz.demoAfterAnswer")}</p>
                    )}
                  </div>
                ) : (
                  <div className="flex min-h-44 flex-col justify-center sm:min-h-52">
                    <DemoPanel key={question.questionId} demoType={questionData.demoType} />
                  </div>
                )}
              </SpecimenFrame>

              {/* 判定の判子。標本の隅に押し、当たった手応えを残す。 */}
              {answer && (
                <div className="pointer-events-none absolute right-2 top-8 sm:right-4">
                  <Stamp
                    key={`stamp-${state.index}`}
                    tone={answeredCorrectly ? "correct" : timedOut ? "timeout" : "wrong"}
                    className="text-base"
                  >
                    {answeredCorrectly
                      ? t("result.correct")
                      : timedOut
                        ? t("result.timeout")
                        : t("result.incorrect")}
                  </Stamp>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 回答ブロック */}
        <section aria-label={t("quiz.choicesAria")} className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-xs text-muted">
              {showingExplanation ? t("quiz.hintChosen") : t("quiz.hintKeys")}
            </p>
            {speech.supported && (
              <button
                type="button"
                onClick={speech.listening ? speech.stop : speech.start}
                disabled={Boolean(answer)}
                className="focus-ring border border-rule-strong px-2 py-0.5 text-xs font-bold disabled:opacity-40"
                aria-pressed={speech.listening}
              >
                {speech.listening ? t("quiz.voiceListening") : t("quiz.voiceAnswer")}
              </button>
            )}
          </div>
          {speech.error && <p className="text-xs text-wrong">{speech.error}</p>}
          {speech.transcript && (
            <p className="text-xs text-muted">
              {t("quiz.voiceHeard", { text: speech.transcript })}
            </p>
          )}
          <div
            key={`choices-${state.index}`}
            className="question-in grid gap-2 sm:grid-cols-2 lg:grid-cols-1"
          >
            {question.choices.map((choiceId, index) => {
              const choice = getQuestion(choiceId);
              if (!choice) {
                return null;
              }
              const isCorrectChoice = choiceId === question.questionId;
              const isSelected = selected === choiceId;

              let tone = "border-rule-strong bg-surface hover:border-ink";
              let mark: string | null = null;
              let markColor = "text-muted";
              if (answer) {
                if (isCorrectChoice) {
                  tone = "border-correct bg-correct-soft";
                  mark = t("quiz.markCorrect");
                  markColor = "text-correct";
                } else if (isSelected) {
                  tone = "border-wrong bg-wrong-soft";
                  mark = t("quiz.markYourAnswer");
                  markColor = "text-wrong";
                } else {
                  // 無効になった選択肢は読める濃さを残す（色だけで正誤を伝えない）。
                  tone = "border-rule bg-surface";
                }
              }

              return (
                <button
                  key={choiceId}
                  type="button"
                  disabled={Boolean(answer)}
                  onClick={() => handleAnswer(choiceId)}
                  aria-label={`${index + 1}. ${termName(locale, choice)}`}
                  className={`focus-ring flex min-h-14 items-center gap-3 border px-3 py-2 text-left transition-colors disabled:cursor-default disabled:opacity-65 ${tone}`}
                >
                  <span
                    aria-hidden="true"
                    className="instrument w-5 shrink-0 text-sm font-semibold text-muted"
                  >
                    {CHOICE_KEYS[index]}
                  </span>
                  <span className="flex-1">
                    <span className="block text-base font-bold leading-tight">
                      {termName(locale, choice)}
                    </span>
                    {locale === "ja" && choice.nameEn ? (
                      <span className="instrument block text-xs text-muted">
                        {choice.nameEn}
                      </span>
                    ) : null}
                  </span>
                  {mark && (
                    <span className={`shrink-0 text-xs font-bold ${markColor}`}>{mark}</span>
                  )}
                </button>
              );
            })}
          </div>
          {!showingExplanation && (
            <p className="text-xs text-muted">{t("quiz.enterHint")}</p>
          )}

          {/* 判定・短い解説・次へ。回答後は、スクロールせずに次へ進める位置へ置く。 */}
          {answer && (
            <div
              ref={verdictRef}
              role="status"
              aria-live="assertive"
              className="verdict-in mt-1 scroll-mt-2 border-t-2 border-ink pt-2"
            >
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <p
                  className={`instrument text-2xl font-semibold ${
                    answeredCorrectly
                      ? "text-correct"
                      : timedOut
                        ? "text-timeout"
                        : "text-wrong"
                  }`}
                >
                  {answeredCorrectly
                    ? t("result.correct")
                    : timedOut
                      ? t("result.timeout")
                      : t("result.incorrect")}
                </p>
                <p className="text-base font-bold leading-tight">{name}</p>
              </div>
              {locale === "ja" ? (
                <p className="instrument mt-0.5 text-xs text-muted">
                  {questionData.nameEn}
                  {questionData.reading ? `（${questionData.reading}）` : ""}
                </p>
              ) : null}
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {termDescription(locale, questionData)}
              </p>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="flex items-baseline gap-2">
                  {earned && (
                    <span
                      key={`gain-${state.index}`}
                      className={`score-pop instrument text-base font-semibold ${
                        earned.total > 0 ? "text-correct" : "text-muted"
                      }`}
                    >
                      {earned.total > 0
                        ? t("quiz.gain", { points: formatPoints(earned.total) })
                        : `0${t("common.points")}`}
                    </span>
                  )}
                  {wonCombo && (
                    <span
                      key={`chip-${state.index}-${streakBefore}`}
                      className="combo-pop border border-correct px-1.5 py-px text-[11px] font-bold text-correct"
                    >
                      {t("quiz.comboChip", { count: streakBefore + 1 })}
                    </span>
                  )}
                </p>
                <p className="text-xs text-muted">
                  {autoRevealRemainingMs !== null
                    ? t("quiz.autoIn", { sec: (autoRevealRemainingMs / 1000).toFixed(1) })
                    : t("quiz.enterHint")}
                </p>
              </div>
              <button
                type="button"
                onClick={handleAdvance}
                data-testid="advance-button"
                className="focus-ring mt-2 flex w-full items-baseline justify-between gap-3 bg-ink px-4 py-3 text-paper transition-colors hover:bg-ink-soft sm:px-5"
              >
                <span className="text-base font-bold">
                  {isLastQuestion ? t("quiz.seeResult") : t("quiz.next")}
                </span>
                <span className="instrument text-xs text-paper/80">
                  {isLastQuestion
                    ? t("result.title")
                    : `${session.timeLimitSec}${t("common.seconds")}`}
                </span>
              </button>
            </div>
          )}
        </section>
      </div>

      {/* 得点の内訳・AIへの指示例・呼び分け。読ませたいが必須ではない内容は畳んでおく。 */}
      {answer && (
        <details className="group mt-3 border-t border-rule">
          <summary className="focus-ring flex cursor-pointer list-none flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2 [&::-webkit-details-marker]:hidden">
            <span className="text-sm font-bold">{t("quiz.details")}</span>
            <span className="flex items-baseline gap-2 text-xs text-muted">
              {t("quiz.detailsNote")}
              <span aria-hidden="true" className="transition-transform group-open:rotate-180">
                ▾
              </span>
            </span>
          </summary>
          <div className="pb-1">
            {/* 得点の内訳。なぜその点数になったかを、次の判断材料として見せる。 */}
            {earned && (
              <dl
                data-testid="score-breakdown"
                className="mt-1 flex max-w-[42rem] flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-rule py-2 text-xs"
              >
                <div className="flex items-baseline gap-1">
                  <dt className="text-muted">{t("quiz.breakBase")}</dt>
                  <dd className="instrument text-sm font-semibold">{earned.base}</dd>
                </div>
                <div className="flex items-baseline gap-1">
                  <dt className="text-muted">{t("quiz.breakSpeed")}</dt>
                  <dd
                    className={`instrument text-sm font-semibold ${
                      earned.speed > 0 ? "text-correct" : "text-muted"
                    }`}
                  >
                    +{earned.speed}
                  </dd>
                </div>
                <div className="flex items-baseline gap-1">
                  <dt className="text-muted">{t("quiz.breakCombo")}</dt>
                  <dd
                    className={`instrument text-sm font-semibold ${
                      earned.combo > 0 ? "text-correct" : "text-muted"
                    }`}
                  >
                    +{earned.combo}
                  </dd>
                </div>
                <div className="flex items-baseline gap-1">
                  <dt className="text-muted">{t("quiz.breakTotal")}</dt>
                  <dd
                    className={`instrument text-sm font-semibold ${
                      earned.total > 0 ? "text-correct" : "text-wrong"
                    }`}
                  >
                    {earned.total > 0 ? `+${formatPoints(earned.total)}` : "0"}
                  </dd>
                </div>
                {earned.total > 0 && earned.speed < 50 && (
                  <p className="text-muted">{t("quiz.fastTip")}</p>
                )}
                {earned.total > 0 && earned.combo >= COMBO_BONUS_MAX && (
                  <p className="text-correct">{t("quiz.comboMaxTip")}</p>
                )}
              </dl>
            )}

            {/* 解答時間の内訳。この1問と、ここまでの平均・最速を並べる。 */}
            <dl
              data-testid="timing-breakdown"
              className="mt-1 flex max-w-[42rem] flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-rule py-2 text-xs"
            >
              <div className="flex items-baseline gap-1">
                <dt className="text-muted">{t("quiz.timingThis")}</dt>
                <dd
                  className={`instrument text-sm font-semibold ${
                    isPersonalBest ? "text-correct" : "text-ink"
                  }`}
                >
                  {formatSeconds(elapsedMs)}
                  {t("common.seconds")}
                </dd>
              </div>
              {timing.correctCount > 0 && (
                <>
                  <div className="flex items-baseline gap-1">
                    <dt className="text-muted">{t("quiz.timingAverage")}</dt>
                    <dd className="instrument text-sm font-semibold">
                      {formatSeconds(timing.averageMs)}
                      {t("common.seconds")}
                    </dd>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <dt className="text-muted">{t("quiz.timingFastest")}</dt>
                    <dd className="instrument text-sm font-semibold">
                      {formatSeconds(timing.fastestMs)}
                      {t("common.seconds")}
                    </dd>
                  </div>
                </>
              )}
              {isPersonalBest && (
                <p className="font-bold text-correct">{t("quiz.personalBest")}</p>
              )}
              {answeredCorrectly &&
                !isPersonalBest &&
                priorTiming.fastestMs !== null &&
                elapsedMs - priorTiming.fastestMs >= 10 && (
                  <p className="text-muted">
                    {t("quiz.timingSlower", {
                      sec: formatSeconds(elapsedMs - priorTiming.fastestMs),
                    })}
                  </p>
                )}
            </dl>

            {/* 実践ケース: 正解の理由と、他の選択肢が合わない理由を並べる。 */}
            {caseReason && caseReasons && (
              <div
                data-testid="case-reasons"
                className="mt-3 max-w-[42rem] border border-rule-strong border-l-2 border-l-ink bg-surface px-3 py-2"
              >
                <p className="text-[11px] font-bold text-ink">{t("quiz.whyThis")}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{caseReason}</p>
                <p className="mt-2 text-[11px] font-bold text-ink">{t("quiz.whyOthers")}</p>
                <ul className="mt-1 space-y-1">
                  {question.choices.map((choiceId) => {
                    if (choiceId === question.questionId) {
                      return null;
                    }
                    const choice = getQuestion(choiceId);
                    const distractorIndex = practicalCase?.distractorIds.indexOf(choiceId) ?? -1;
                    const reason =
                      distractorIndex >= 0 ? caseReasons[distractorIndex] : undefined;
                    if (!choice || !reason) {
                      return null;
                    }
                    return (
                      <li key={choiceId} className="text-sm leading-relaxed text-ink-soft">
                        <span className="font-bold text-ink">{termName(locale, choice)}</span>
                        <span className="mt-0.5 block">{reason}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <div className="mt-3 flex max-w-[42rem] flex-wrap gap-2 [&>*]:min-w-[16rem] [&>*]:flex-1">
              <InstructionExample question={questionData} />
              <DistinctionNote
                question={questionData}
                compareWith={
                  session.mode === "confusable" && selected && selected !== question.questionId
                    ? getQuestion(selected)
                    : undefined
                }
              />
            </div>
          </div>
        </details>
      )}

      <p className="sr-only" aria-live="polite">
        {answering
          ? t("quiz.srQuestion", { index: state.index + 1, sec: session.timeLimitSec })
          : showingExplanation
            ? t("quiz.srPaused")
            : ""}
      </p>
    </main>
  );
}
