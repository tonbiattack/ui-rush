"use client";

import { useSyncExternalStore } from "react";
import {
  DAILY_STORAGE_KEY,
  DAILY_VERSION,
  mergeDailyRecord,
  parseDailyRecord,
  type DailyRecord,
} from "./daily";

const EMPTY: DailyRecord = { version: DAILY_VERSION, days: {}, best: null };
const EVENT = "ui-rush:daily";

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(DAILY_STORAGE_KEY);
  } catch {
    return null;
  }
}

let cached: DailyRecord | null = null;
let cachedRaw: string | null | undefined;

function getSnapshot(): DailyRecord {
  const raw = readRaw();
  if (cached === null || raw !== cachedRaw) {
    cached = parseDailyRecord(raw);
    cachedRaw = raw;
  }
  return cached;
}

function subscribe(onChange: () => void): () => void {
  const storage = (event: StorageEvent) => {
    if (event.key === DAILY_STORAGE_KEY || event.key === null) {
      onChange();
    }
  };
  const local = () => onChange();
  window.addEventListener("storage", storage);
  window.addEventListener(EVENT, local);
  return () => {
    window.removeEventListener("storage", storage);
    window.removeEventListener(EVENT, local);
  };
}

function write(next: DailyRecord): void {
  const raw = JSON.stringify(next);
  try {
    window.localStorage.setItem(DAILY_STORAGE_KEY, raw);
  } catch {
    // 保存できなくてもプレイ自体は完了する。
  }
  cached = next;
  cachedRaw = raw;
  window.dispatchEvent(new Event(EVENT));
}

/**
 * 今日の10問の結果を保存する。同じ日は上書き、自己ベストは最高得点のときだけ更新。
 * 返り値の isNewBest は自己ベストを更新したかどうか。
 */
export function recordDailyResult(
  dateKey: string,
  result: { score: number; correct: number; total: number },
  now = new Date(),
): boolean {
  const { record, isNewBest } = mergeDailyRecord(
    getSnapshot(),
    dateKey,
    result,
    now.toISOString(),
  );
  write(record);
  return isNewBest;
}

export function useDailyRecord(): DailyRecord {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}
