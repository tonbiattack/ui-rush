import { describe, expect, it, vi } from "vitest";
import {
  DAILY_ARCHIVE_DAYS,
  DAILY_QUESTION_COUNT,
  DAILY_TIME_LIMIT_SEC,
  dailyDateKey,
  dailySeed,
  mergeDailyRecord,
  parseDailyRecord,
  seededRng,
  type DailyRecord,
} from "./daily";
import { createDailySession, isQuizMode } from "./quiz";

const emptyRecord = (): DailyRecord => ({ version: 1, days: {}, best: null });

describe("dailyDateKey", () => {
  it("端末のローカル日付を YYYY-MM-DD で返す", () => {
    expect(dailyDateKey(new Date(2026, 11, 3, 0, 0, 0))).toBe("2026-12-03");
    expect(dailyDateKey(new Date(2026, 0, 9, 23, 59, 59))).toBe("2026-01-09");
  });

  it("日付の境目は午前0時で切り替わる", () => {
    const beforeMidnight = new Date(2026, 11, 3, 23, 59, 59, 999);
    const midnight = new Date(2026, 11, 4, 0, 0, 0, 0);
    expect(dailyDateKey(beforeMidnight)).toBe("2026-12-03");
    expect(dailyDateKey(midnight)).toBe("2026-12-04");
  });
});

describe("dailySeed / seededRng", () => {
  it("同じ日付からは同じ種になる", () => {
    expect(dailySeed("2026-12-03")).toBe(dailySeed("2026-12-03"));
    expect(dailySeed("2026-12-03")).not.toBe(dailySeed("2026-12-04"));
  });

  it("同じ種からは同じ乱数列になる", () => {
    const a = seededRng(dailySeed("2026-12-03"));
    const b = seededRng(dailySeed("2026-12-03"));
    const first = Array.from({ length: 20 }, () => a());
    const second = Array.from({ length: 20 }, () => b());
    expect(first).toEqual(second);
    expect(first.every((value) => value >= 0 && value < 1)).toBe(true);
  });

  it("種が違えば乱数列も変わる", () => {
    const a = seededRng(dailySeed("2026-12-03"));
    const b = seededRng(dailySeed("2026-12-04"));
    expect(Array.from({ length: 10 }, () => a())).not.toEqual(
      Array.from({ length: 10 }, () => b()),
    );
  });
});

describe("createDailySession", () => {
  it("10問・1問5秒の daily セッションを作る", () => {
    const session = createDailySession({ dateKey: "2026-12-03" });
    expect(session.mode).toBe("daily");
    expect(session.timeLimitSec).toBe(DAILY_TIME_LIMIT_SEC);
    expect(session.dailyDateKey).toBe("2026-12-03");
    expect(session.questions).toHaveLength(DAILY_QUESTION_COUNT);
  });

  it("同じ日付なら、何度作っても問題も選択肢も同じ順になる", () => {
    const first = createDailySession({ dateKey: "2026-12-03" });
    const second = createDailySession({ dateKey: "2026-12-03" });
    expect(second.questions).toEqual(first.questions);
  });

  it("Math.random に依存しない", () => {
    const spy = vi.spyOn(Math, "random").mockReturnValue(0.123456);
    try {
      const first = createDailySession({ dateKey: "2026-12-03" });
      spy.mockReturnValue(0.987654);
      const second = createDailySession({ dateKey: "2026-12-03" });
      expect(second.questions).toEqual(first.questions);
    } finally {
      spy.mockRestore();
    }
  });

  it("日付が変わると別の10問になる", () => {
    const first = createDailySession({ dateKey: "2026-12-03" });
    const second = createDailySession({ dateKey: "2026-12-04" });
    expect(second.questions.map((item) => item.questionId)).not.toEqual(
      first.questions.map((item) => item.questionId),
    );
  });

  it("同じセッション内で問題IDが重複せず、選択肢は4つで正解を含む", () => {
    const session = createDailySession({ dateKey: "2026-12-03" });
    const ids = session.questions.map((item) => item.questionId);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of session.questions) {
      expect(item.choices).toHaveLength(4);
      expect(new Set(item.choices).size).toBe(4);
      expect(item.choices).toContain(item.questionId);
    }
  });

  it("daily は出題モードとして受け付ける", () => {
    expect(isQuizMode("daily")).toBe(true);
    expect(isQuizMode("daily2")).toBe(false);
  });
});

describe("mergeDailyRecord", () => {
  it("同じ日の結果は最後の挑戦で上書きする", () => {
    const first = mergeDailyRecord(
      emptyRecord(),
      "2026-12-03",
      { score: 900, correct: 5, total: 10 },
      "2026-12-03T00:10:00.000Z",
    );
    const second = mergeDailyRecord(
      first.record,
      "2026-12-03",
      { score: 1200, correct: 7, total: 10 },
      "2026-12-03T01:10:00.000Z",
    );
    expect(second.record.days["2026-12-03"]?.score).toBe(1200);
    expect(second.record.days["2026-12-03"]?.correct).toBe(7);
    expect(second.record.best?.score).toBe(1200);
  });

  it("自己ベストは得点が高いときだけ更新する", () => {
    const first = mergeDailyRecord(
      emptyRecord(),
      "2026-12-03",
      { score: 1200, correct: 7, total: 10 },
      "2026-12-03T00:10:00.000Z",
    );
    const lower = mergeDailyRecord(
      first.record,
      "2026-12-04",
      { score: 900, correct: 6, total: 10 },
      "2026-12-04T00:10:00.000Z",
    );
    expect(lower.isNewBest).toBe(false);
    expect(lower.record.best?.score).toBe(1200);
    expect(lower.record.best?.dateKey).toBe("2026-12-03");

    const higher = mergeDailyRecord(
      lower.record,
      "2026-12-05",
      { score: 1500, correct: 9, total: 10 },
      "2026-12-05T00:10:00.000Z",
    );
    expect(higher.isNewBest).toBe(true);
    expect(higher.record.best?.score).toBe(1500);
    expect(higher.record.best?.dateKey).toBe("2026-12-05");
  });

  it("同じ得点なら正解数が多い結果を自己ベストにする", () => {
    const first = mergeDailyRecord(
      emptyRecord(),
      "2026-12-03",
      { score: 1200, correct: 7, total: 10 },
      "2026-12-03T00:10:00.000Z",
    );
    const sameScore = mergeDailyRecord(
      first.record,
      "2026-12-04",
      { score: 1200, correct: 8, total: 10 },
      "2026-12-04T00:10:00.000Z",
    );
    expect(sameScore.isNewBest).toBe(true);
    expect(sameScore.record.best?.correct).toBe(8);
  });

  it("保存する日数は上限までに切り詰める", () => {
    let record = emptyRecord();
    for (let day = 1; day <= DAILY_ARCHIVE_DAYS + 5; day += 1) {
      const dateKey = `2026-${String(Math.floor((day - 1) / 28) + 1).padStart(2, "0")}-${String(
        ((day - 1) % 28) + 1,
      ).padStart(2, "0")}`;
      record = mergeDailyRecord(
        record,
        dateKey,
        { score: day, correct: 1, total: 10 },
        `${dateKey}T00:00:00.000Z`,
      ).record;
    }
    const keys = Object.keys(record.days);
    expect(keys).toHaveLength(DAILY_ARCHIVE_DAYS);
    // 新しい日付が残り、古い日付から消える。
    expect(keys).toContain("2026-03-05");
    expect(keys).not.toContain("2026-01-01");
  });
});

describe("parseDailyRecord", () => {
  it("壊れた保存データは空の記録として読む", () => {
    expect(parseDailyRecord(null).days).toEqual({});
    expect(parseDailyRecord("{").best).toBeNull();
    expect(parseDailyRecord(JSON.stringify({ version: 99 })).best).toBeNull();
  });

  it("保存した記録を復元する", () => {
    const record = mergeDailyRecord(
      emptyRecord(),
      "2026-12-03",
      { score: 1200, correct: 7, total: 10 },
      "2026-12-03T00:10:00.000Z",
    ).record;
    const restored = parseDailyRecord(JSON.stringify(record));
    expect(restored.days["2026-12-03"]).toEqual(record.days["2026-12-03"]);
    expect(restored.best).toEqual(record.best);
  });
});
