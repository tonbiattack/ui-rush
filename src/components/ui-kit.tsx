import Link from "next/link";
import { LanguageSwitch } from "@/components/language-switch";

/** 全画面共通の上端。細い罫線と、計器風の小さな数字だけで構成する。 */
export function Masthead({ right }: { right?: React.ReactNode }) {
  return (
    <header className="mb-6 flex items-baseline justify-between gap-3 border-b border-ink pb-2">
      <Link prefetch={false} href="/" className="focus-ring flex items-baseline gap-2">
        <span className="instrument text-xl font-semibold tracking-tight">UI RUSH</span>
      </Link>
      <div className="flex flex-wrap items-baseline justify-end gap-x-3 gap-y-1">
        <LanguageSwitch />
        {right ? <div className="text-[11px] text-muted">{right}</div> : null}
      </div>
    </header>
  );
}

/** 節の見出し。大文字ラベルではなく、日本語の短い名詞＋細い罫線。 */
export function SectionHead({
  title,
  note,
  action,
}: {
  title: string;
  note?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-2 border-b border-rule pb-1">
      <h2 className="text-sm font-bold">{title}</h2>
      {action ?? (note ? <p className="text-[11px] text-muted">{note}</p> : null)}
    </div>
  );
}

/** 仕様表の1行。左にラベル、右に操作。 */
export function SpecRow({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] items-center gap-x-3 gap-y-1 border-b border-rule py-3 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-x-4">
      <div>
        <p className="text-sm font-bold leading-tight">{label}</p>
        {hint ? <p className="mt-0.5 text-[10px] leading-snug text-muted">{hint}</p> : null}
      </div>
      <div className="max-w-[34rem]">{children}</div>
    </div>
  );
}

/**
 * 折りたたみ。設定や決まりごとのように、最初に読ませなくてよい内容を
 * 開始導線より下へ退避させるために使う。既定は閉じた状態。
 */
export function Disclosure({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group border-b border-rule">
      <summary className="focus-ring flex cursor-pointer list-none items-baseline justify-between gap-2 py-3 [&::-webkit-details-marker]:hidden">
        <span className="text-sm font-bold">{title}</span>
        <span className="flex items-baseline gap-2">
          {note ? <span className="text-[11px] text-muted">{note}</span> : null}
          <span
            aria-hidden="true"
            className="text-[11px] text-muted transition-transform group-open:rotate-180"
          >
            ▾
          </span>
        </span>
      </summary>
      <div className="pb-3">{children}</div>
    </details>
  );
}

/** 押せる選択肢。角丸カードではなく、枠線と反転で状態を表す。 */
export function ChoiceTile({
  selected,
  onClick,
  children,
  className = "",
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`focus-ring flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap border px-2 py-2 text-[13px] font-bold transition-colors sm:px-3 sm:text-sm ${
        selected
          ? "border-ink bg-ink text-paper"
          : "border-rule-strong bg-surface text-ink-soft hover:border-ink"
      } ${className}`}
    >
      {children}
    </button>
  );
}

/** 標本枠。デモだけが画面で一番明るい物体になるよう、細い罫線と四隅の目盛りで囲う。 */
export function SpecimenFrame({
  label,
  children,
  footer,
}: {
  label: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="relative border border-rule-strong bg-surface">
      <span aria-hidden="true" className="absolute -left-px -top-px h-2 w-2 border-l border-t border-ink" />
      <span aria-hidden="true" className="absolute -right-px -top-px h-2 w-2 border-r border-t border-ink" />
      <span aria-hidden="true" className="absolute -bottom-px -left-px h-2 w-2 border-b border-l border-ink" />
      <span aria-hidden="true" className="absolute -bottom-px -right-px h-2 w-2 border-b border-r border-ink" />
      <p className="border-b border-rule px-3 py-1 text-[10px] font-medium tracking-wide text-muted">
        {label}
      </p>      <div className="bg-paper p-3 sm:p-4">{children}</div>
      {footer ? <div className="border-t border-rule px-3 py-1.5">{footer}</div> : null}
    </div>
  );
}

/** 大きな数字。設定値・スコアなど「計器」として見せたい数に使う。 */
export function Figure({
  value,
  unit,
  size = "lg",
}: {
  value: string | number;
  unit?: string;
  size?: "sm" | "lg";
}) {
  return (
    <span className="instrument inline-flex items-baseline gap-1">
      <span className={size === "lg" ? "text-4xl font-semibold leading-none" : "text-xl font-semibold leading-none"}>
        {value}
      </span>
      {unit ? <span className="text-xs font-medium text-muted">{unit}</span> : null}
    </span>
  );
}

export type StampTone = "correct" | "wrong" | "timeout";

/**
 * Tailwind は @utility をソース中のリテラル文字列からしか生成しないため、
 * `stamp-${tone}` の補間ではなくリテラルで持つ。
 */
const STAMP_TONE_CLASS: Record<StampTone, string> = {
  correct: "stamp-correct",
  wrong: "stamp-wrong",
  timeout: "stamp-timeout",
};

/**
 * 回答確定を紙に押す判子として見せる。読み上げは呼び出し側の
 * role="status" が担うため、この要素は aria-hidden にする。
 */
export function Stamp({
  tone,
  children,
  className = "",
}: {
  tone: StampTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`stamp ${STAMP_TONE_CLASS[tone]} pointer-events-none inline-block select-none px-2 py-0.5 text-sm font-bold leading-none ${className}`}
    >
      {children}
    </span>
  );
}
