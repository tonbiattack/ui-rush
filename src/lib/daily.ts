/**
 * 毎日共通の10問チャレンジで使う、日付・乱数・保存形式のユーティリティ。
 * 出題そのもの（セッション生成）は quiz.ts 側に置き、ここは純粋な計算だけを持つ。
 */

export const DAILY_QUESTION_COUNT = 10;
export const DAILY_TIME_LIMIT_SEC = 5;

/** 保存形式のバージョン。形を変えたら上げる。 */
export const DAILY_VERSION = 1;
export const DAILY_STORAGE_KEY = "ui-rush/daily/v1";

/** 1日分の結果。同じ日に何度か挑戦したときは最後の結果を残す。 */
export interface DailyDayResult {
  score: number;
  correct: number;
  total: number;
  /** 最後に解いた日時（ISO文字列）。 */
  finishedAt: string;
}

export interface DailyBest extends DailyDayResult {
  /** 自己ベストを出した日付（YYYY-MM-DD）。 */
  dateKey: string;
}

export interface DailyRecord {
  version: typeof DAILY_VERSION;
  /** 日付（YYYY-MM-DD）ごとの結果。 */
  days: Record<string, DailyDayResult>;
  /** これまでの自己ベスト。まだ挑戦していなければ null。 */
  best: DailyBest | null;
}

/** 端末のローカル日付を YYYY-MM-DD で返す。日付の境目は午前0時（端末時刻）。 */
export function dailyDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** 出題を日付から決めるための種。同じ日付文字列なら常に同じ値になる。 */
export function dailySeed(dateKey: string): number {
  // FNV-1a（32bit）。暗号用途ではなく、日付を散らすためだけに使う。
  let hash = 0x811c9dc5;
  for (let index = 0; index < dateKey.length; index += 1) {
    hash ^= dateKey.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** 種から再現可能な疑似乱数を作る（mulberry32）。 */
export function seededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export const DAILY_ARCHIVE_DAYS = 90;

function readCount(input: unknown): number {
  return typeof input === "number" && Number.isFinite(input) ? Math.max(0, Math.floor(input)) : 0;
}

function parseDayResult(input: unknown): DailyDayResult | null {
  if (typeof input !== "object" || input === null) {
    return null;
  }
  const value = input as Partial<DailyDayResult>;
  if (typeof value.finishedAt !== "string") {
    return null;
  }
  const total = readCount(value.total);
  if (total === 0) {
    return null;
  }
  return {
    score: readCount(value.score),
    correct: Math.min(readCount(value.correct), total),
    total,
    finishedAt: value.finishedAt,
  };
}

/** 保存データを安全に読む。壊れていれば空の記録にする。 */
export function parseDailyRecord(raw: string | null): DailyRecord {
  const empty: DailyRecord = { version: DAILY_VERSION, days: {}, best: null };
  if (!raw) {
    return empty;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return empty;
  }
  if (typeof parsed !== "object" || parsed === null) {
    return empty;
  }
  const candidate = parsed as Partial<DailyRecord>;
  if (candidate.version !== DAILY_VERSION) {
    return empty;
  }

  const days: Record<string, DailyDayResult> = {};
  if (typeof candidate.days === "object" && candidate.days !== null) {
    for (const [dateKey, value] of Object.entries(candidate.days)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
        continue;
      }
      const day = parseDayResult(value);
      if (day) {
        days[dateKey] = day;
      }
    }
  }

  const bestValue = candidate.best;
  const bestDay =
    typeof bestValue === "object" && bestValue !== null
      ? parseDayResult(bestValue)
      : null;
  const bestDateKey =
    typeof bestValue === "object" && bestValue !== null
      ? (bestValue as Partial<DailyBest>).dateKey
      : undefined;
  const best =
    bestDay && typeof bestDateKey === "string" && /^\d{4}-\d{2}-\d{2}$/.test(bestDateKey)
      ? { ...bestDay, dateKey: bestDateKey }
      : null;

  return { version: DAILY_VERSION, days, best };
}

/**
 * 1日分の結果を記録する。同じ日の挑戦は上書きし、自己ベストは得点が高いときだけ更新する。
 * 保存する日数は DAILY_ARCHIVE_DAYS 日までに切り詰める。純粋関数。
 */
export function mergeDailyRecord(
  record: DailyRecord,
  dateKey: string,
  result: { score: number; correct: number; total: number },
  nowIso: string,
): { record: DailyRecord; isNewBest: boolean } {
  const day: DailyDayResult = {
    score: Math.max(0, Math.round(result.score)),
    correct: Math.max(0, Math.min(result.correct, result.total)),
    total: Math.max(0, result.total),
    finishedAt: nowIso,
  };

  const days = { ...record.days, [dateKey]: day };
  const keptKeys = Object.keys(days)
    .sort()
    .slice(-DAILY_ARCHIVE_DAYS);
  const keptDays: Record<string, DailyDayResult> = {};
  for (const key of keptKeys) {
    const value = days[key];
    if (value) {
      keptDays[key] = value;
    }
  }

  const isNewBest =
    record.best === null ||
    day.score > record.best.score ||
    (day.score === record.best.score && day.correct > record.best.correct);
  const best: DailyBest = isNewBest
    ? { ...day, dateKey }
    : (record.best as DailyBest);

  return { record: { version: DAILY_VERSION, days: keptDays, best }, isNewBest };
}
