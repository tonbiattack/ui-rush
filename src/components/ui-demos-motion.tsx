"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { DemoFrame } from "@/components/ui-demos";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

const noopSubscribe = () => () => {};

const cx = (...values: Array<string | false | null | undefined>) =>
  values.filter(Boolean).join(" ");

const inputClass =
  "focus-ring w-full rounded-sm border border-rule-strong bg-surface px-2 py-1.5 text-sm";

/* ------------------------------------------------------------------ */
/* 入力中の候補表示                                                    */
/* ------------------------------------------------------------------ */

const STATIONS = [
  "渋谷",
  "渋谷駅",
  "新宿",
  "新宿三丁目",
  "秋葉原",
  "品川",
  "池袋",
  "東京",
];

function AutocompleteDemo() {
  const id = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = STATIONS.filter((station) => station.includes(query)).slice(0, 5);
  const show = open && filtered.length > 0;
  const activeOption = show ? filtered[Math.min(active, filtered.length - 1)] : null;

  const choose = (value: string) => {
    setSelected(value);
    setQuery(value);
    setOpen(false);
  };

  return (
    <DemoFrame hint="打つと候補が出ます。↑↓で選び、Enterで決めます">
      <div className="rounded-md border border-rule bg-white p-4">
        <label htmlFor={id} className="text-xs font-bold text-ink-soft">
          駅名
        </label>
        <input
          id={id}
          role="combobox"
          aria-expanded={show}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={activeOption ? `${id}-${activeOption}` : undefined}
          value={query}
          placeholder="例: 渋"
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(null);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          onKeyDown={(event) => {
            if (!show) {
              return;
            }
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((value) => (value + 1) % filtered.length);
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((value) => (value - 1 + filtered.length) % filtered.length);
            } else if (event.key === "Enter" && activeOption) {
              event.preventDefault();
              choose(activeOption);
            } else if (event.key === "Escape") {
              setOpen(false);
            }
          }}
          className={cx(inputClass, "mt-1")}
        />
        {show && (
          <ul
            id={`${id}-list`}
            role="listbox"
            className="mt-1 max-h-24 overflow-auto border border-rule bg-surface"
          >
            {filtered.map((station, index) => (
              <li
                key={station}
                id={`${id}-${station}`}
                role="option"
                aria-selected={index === active}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(station)}
                className={cx(
                  "cursor-pointer px-2 py-1 text-sm",
                  index === active ? "bg-paper font-bold" : "hover:bg-paper",
                )}
              >
                {station}
              </li>
            ))}
          </ul>
        )}
        <p role="status" className="mt-2 text-[11px] text-muted">
          選択中: {selected ?? "なし"}
        </p>
      </div>
    </DemoFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 末尾が近づいたら自動で足す                                          */
/* ------------------------------------------------------------------ */

function InfiniteScrollDemo() {
  const [count, setCount] = useState(4);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number | null>(null);
  const total = 12;

  useEffect(() => {
    return () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
    };
  }, []);

  const load = useCallback(() => {
    if (loading || count >= total) {
      return;
    }
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setCount((value) => Math.min(total, value + 4));
      setLoading(false);
    }, 600);
  }, [count, loading, total]);

  return (
    <DemoFrame hint="下までスクロールすると続きを自動で読みます">
      <div className="rounded-md border border-rule bg-white">
        <div
          className="max-h-32 overflow-y-auto"
          onScroll={(event) => {
            const el = event.currentTarget;
            if (el.scrollTop + el.clientHeight >= el.scrollHeight - 20) {
              load();
            }
          }}
        >
          <ol className="divide-y divide-rule">
            {Array.from({ length: count }, (_, index) => (
              <li key={index} className="px-3 py-1.5 text-xs">
                写真 {index + 1}
              </li>
            ))}
            {loading && (
              <li className="px-3 py-1.5 text-[11px] text-muted" role="status">
                読み込み中
              </li>
            )}
          </ol>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-rule px-2 py-1">
          <span role="status" className="text-[11px] text-muted">
            {count} / {total}件
          </span>
          <button
            type="button"
            onClick={load}
            disabled={loading || count >= total}
            className="focus-ring border border-rule-strong px-2 py-0.5 text-[11px] font-bold disabled:opacity-40"
          >
            {count >= total ? "すべて表示済み" : "続きを読み込む"}
          </button>
        </div>
      </div>
    </DemoFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 行を払って操作を出す                                                */
/* ------------------------------------------------------------------ */

type SwipeRow = { id: string; title: string; state: "open" | "archived" | "deleted" };

const INITIAL_ROWS: SwipeRow[] = [
  { id: "r1", title: "請求書の確認", state: "open" },
  { id: "r2", title: "見積もりの返信", state: "open" },
  { id: "r3", title: "議事録の共有", state: "open" },
];

function SwipeActionDemo() {
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [offset, setOffset] = useState<Record<string, number>>({});
  const startX = useRef<number | null>(null);

  const setRow = (id: string, state: SwipeRow["state"]) => {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, state } : row)));
    setOffset((current) => ({ ...current, [id]: 0 }));
  };

  return (
    <DemoFrame hint="行を左に払うと操作が出ます。キーボードは行の「操作」から">
      <ul className="overflow-hidden rounded-md border border-rule bg-white">
        {rows.map((row) => {
          const x = offset[row.id] ?? 0;
          return (
            <li key={row.id} className="relative border-b border-rule last:border-b-0">
              <div className="absolute inset-y-0 right-0 flex">
                <button
                  type="button"
                  onClick={() => setRow(row.id, "archived")}
                  className="w-[52px] bg-paper px-2 text-[11px] font-bold text-ink-soft"
                >
                  保管
                </button>
                <button
                  type="button"
                  onClick={() => setRow(row.id, "deleted")}
                  className="w-[52px] bg-wrong px-2 text-[11px] font-bold text-white"
                >
                  削除
                </button>
              </div>
              <div
                className="relative flex touch-pan-y items-center gap-2 bg-white px-3 py-2 transition-transform duration-150"
                style={{ transform: `translateX(${x}px)` }}
                onPointerDown={(event) => {
                  startX.current = event.clientX;
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
                onPointerMove={(event) => {
                  if (startX.current === null) {
                    return;
                  }
                  const dx = event.clientX - startX.current;
                  setOffset((current) => ({
                    ...current,
                    [row.id]: Math.max(-104, Math.min(0, dx)),
                  }));
                }}
                onPointerUp={() => {
                  startX.current = null;
                  setOffset((current) => ({
                    ...current,
                    [row.id]: (current[row.id] ?? 0) < -52 ? -104 : 0,
                  }));
                }}
                onPointerCancel={() => {
                  startX.current = null;
                  setOffset((current) => ({ ...current, [row.id]: 0 }));
                }}
              >
                <span className="flex-1">
                  <span className="block text-xs font-medium">{row.title}</span>
                  <span className="block text-[10px] text-muted">
                    {row.state === "archived"
                      ? "保管しました"
                      : row.state === "deleted"
                        ? "削除しました"
                        : "未対応"}
                  </span>
                </span>
                {row.state !== "open" ? (
                  <button
                    type="button"
                    onClick={() => setRow(row.id, "open")}
                    className="focus-ring border border-rule-strong px-1.5 py-0.5 text-[10px] font-bold"
                  >
                    元に戻す
                  </button>
                ) : (
                  <button
                    type="button"
                    aria-label={`${row.title} の操作を表示`}
                    onClick={() =>
                      setOffset((current) => ({
                        ...current,
                        [row.id]: (current[row.id] ?? 0) < -20 ? 0 : -104,
                      }))
                    }
                    className="focus-ring border border-rule-strong px-1.5 py-0.5 text-[10px] font-bold"
                  >
                    操作
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </DemoFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 払い切って閉じる                                                    */
/* ------------------------------------------------------------------ */

function SwipeToDismissDemo() {
  const [cards, setCards] = useState([
    { id: "c1", title: "新しいコメント", detail: "デザイン案に2件" },
    { id: "c2", title: "更新のお知らせ", detail: "アプリの更新があります" },
    { id: "c3", title: "招待", detail: "チームへの招待" },
  ]);
  const [removed, setRemoved] = useState<{ id: string; title: string; detail: string } | null>(
    null,
  );
  const [drag, setDrag] = useState<Record<string, number>>({});
  const startX = useRef<number | null>(null);

  const dismiss = (id: string) => {
    const target = cards.find((card) => card.id === id);
    if (!target) {
      return;
    }
    setRemoved(target);
    setCards((current) => current.filter((card) => card.id !== id));
  };

  return (
    <DemoFrame hint="カードを横に払い切ると閉じます">
      <div className="rounded-md border border-rule bg-white p-3">
        {cards.length === 0 ? (
          <p className="py-4 text-center text-xs text-muted">すべて閉じました</p>
        ) : (
          <ul className="space-y-1.5">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex touch-pan-y items-center gap-2 rounded-sm border border-rule bg-surface px-2 py-1.5 transition-transform duration-150"
                style={{ transform: `translateX(${drag[card.id] ?? 0}px)` }}
                onPointerDown={(event) => {
                  startX.current = event.clientX;
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
                onPointerMove={(event) => {
                  if (startX.current === null) {
                    return;
                  }
                  const dx = event.clientX - startX.current;
                  setDrag((current) => ({ ...current, [card.id]: Math.max(-90, Math.min(90, dx)) }));
                }}
                onPointerUp={() => {
                  const dx = drag[card.id] ?? 0;
                  startX.current = null;
                  setDrag((current) => ({ ...current, [card.id]: 0 }));
                  if (Math.abs(dx) > 56) {
                    dismiss(card.id);
                  }
                }}
                onPointerCancel={() => {
                  startX.current = null;
                  setDrag((current) => ({ ...current, [card.id]: 0 }));
                }}
              >
                <span className="flex-1">
                  <span className="block text-xs font-medium">{card.title}</span>
                  <span className="block text-[10px] text-muted">{card.detail}</span>
                </span>
                <button
                  type="button"
                  aria-label={`${card.title} を閉じる`}
                  onClick={() => dismiss(card.id)}
                  className="focus-ring border border-rule-strong px-1.5 py-0.5 text-[10px] font-bold"
                >
                  閉じる
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-2 min-h-4" role="status">
          {removed && (
            <p className="flex items-center justify-between gap-2 text-[11px] text-muted">
              「{removed.title}」を閉じました
              <button
                type="button"
                onClick={() => {
                  setCards((current) => [...current, removed]);
                  setRemoved(null);
                }}
                className="focus-ring border border-rule-strong px-1.5 py-0.5 text-[10px] font-bold"
              >
                元に戻す
              </button>
            </p>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 押し続けてメニュー                                                  */
/* ------------------------------------------------------------------ */

function LongPressDemo() {
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const timer = useRef<number | null>(null);
  const interval = useRef<number | null>(null);

  const clear = useCallback(() => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    if (interval.current !== null) {
      window.clearInterval(interval.current);
      interval.current = null;
    }
    setProgress(0);
  }, []);

  useEffect(() => clear, [clear]);

  const start = () => {
    if (open) {
      return;
    }
    clear();
    const started = Date.now();
    interval.current = window.setInterval(() => {
      setProgress(Math.min(100, ((Date.now() - started) / 500) * 100));
    }, 30);
    timer.current = window.setTimeout(() => {
      clear();
      setOpen(true);
    }, 500);
  };

  return (
    <DemoFrame hint="写真を0.5秒押し続けるとメニューが開きます">
      <div className="relative rounded-md border border-rule bg-white p-4">
        <button
          type="button"
          onPointerDown={start}
          onPointerUp={clear}
          onPointerLeave={clear}
          onPointerCancel={clear}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setOpen(true);
            }
          }}
          aria-haspopup="menu"
          aria-expanded={open}
          className="focus-ring relative block h-16 w-24 touch-none overflow-hidden rounded-sm bg-paper text-[11px] font-bold text-ink-soft"
        >
          写真
          {progress > 0 && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 bg-ink/30"
              style={{ height: `${progress}%` }}
            />
          )}
        </button>
        <p aria-live="polite" className="mt-2 text-[11px] text-muted">
          {picked ? `${picked}を選びました` : "押し続けると、コピー・共有・削除が出ます"}
        </p>
        {open && (
          <div
            role="menu"
            aria-label="写真の操作"
            className="absolute right-2 top-2 w-32 rounded-sm border border-rule-strong bg-surface py-1 shadow-[0_10px_28px_-12px_rgba(22,25,26,0.45)]"
          >
            {["コピー", "共有", "削除"].map((item) => (
              <button
                key={item}
                type="button"
                role="menuitem"
                onClick={() => {
                  setPicked(item);
                  setOpen(false);
                }}
                className="focus-ring block w-full px-2 py-1 text-left text-xs hover:bg-paper"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </DemoFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 振動で伝える                                                        */
/* ------------------------------------------------------------------ */

function HapticFeedbackDemo() {
  const supported = useSyncExternalStore(
    noopSubscribe,
    () => typeof navigator !== "undefined" && "vibrate" in navigator,
    () => false,
  );
  const [fired, setFired] = useState<string | null>(null);
  const [pulse, setPulse] = useState(0);

  const fire = (label: string, pattern: number | number[]) => {
    setFired(label);
    setPulse((value) => value + 1);
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  };

  return (
    <DemoFrame hint="対応端末では振動します。非対応でも見た目の反応は確認できます">
      <div className="rounded-md border border-rule bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {[
            { label: "短く1回", pattern: 12 },
            { label: "2回", pattern: [10, 60, 10] },
            { label: "成功", pattern: [8, 40, 18] },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => fire(item.label, item.pattern)}
              className="focus-ring rounded-sm border border-rule-strong px-2 py-1 text-[11px] font-bold hover:bg-paper"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span
            key={pulse}
            aria-hidden="true"
            className={cx(
              "inline-block h-8 w-8 rounded-full border-2 border-ink-soft",
              pulse > 0 && "animate-ping",
            )}
          />
          <p role="status" className="text-[11px] text-muted">
            {supported === null
              ? "対応を確認しています"
              : supported
                ? "振動に対応しています"
                : "この環境は振動に非対応です（iOS Safari など）"}
            {fired ? ` / 送信: ${fired}` : ""}
          </p>
        </div>
      </div>
    </DemoFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 先に反映して、失敗したら戻す                                        */
/* ------------------------------------------------------------------ */

function OptimisticUIDemo() {
  const [likes, setLikes] = useState(12);
  const [saved, setSaved] = useState(12);
  const [pending, setPending] = useState(false);
  const [failNext, setFailNext] = useState(false);
  const [error, setError] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
    };
  }, []);

  const like = () => {
    if (pending) {
      return;
    }
    const next = likes + 1;
    setLikes(next);
    setPending(true);
    setError(false);
    timer.current = window.setTimeout(() => {
      setPending(false);
      if (failNext) {
        setLikes(saved);
        setError(true);
      } else {
        setSaved(next);
      }
    }, 800);
  };

  return (
    <DemoFrame hint="押した瞬間に数が増え、保存に失敗すると元へ戻ります">
      <div className="rounded-md border border-rule bg-white p-4">
        <button
          type="button"
          onClick={like}
          disabled={pending}
          className="focus-ring rounded-sm border border-rule-strong px-3 py-1.5 text-sm font-bold hover:bg-paper disabled:opacity-60"
        >
          いいね {likes}
        </button>
        <label className="mt-3 flex items-center gap-2 text-[11px] text-ink-soft">
          <input
            type="checkbox"
            checked={failNext}
            onChange={(event) => setFailNext(event.target.checked)}
            className="h-3.5 w-3.5 accent-ink"
          />
          次の保存を失敗させる
        </label>
        <p role="status" className="mt-2 text-[11px] text-muted">
          {error
            ? "保存に失敗しました。表示を戻しました"
            : pending
              ? "保存しています"
              : "保存済み"}
        </p>
      </div>
    </DemoFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 同じ画像がつながって移動する                                        */
/* ------------------------------------------------------------------ */

const PHOTOS = [
  { id: "p1", title: "海辺の朝", tone: "from-[#cfe3da] to-[#7fa89a]" },
  { id: "p2", title: "森の道", tone: "from-[#dfe6cf] to-[#8a9b6a]" },
  { id: "p3", title: "夜の街", tone: "from-[#d7d9e4] to-[#6d7288]" },
];

function SharedElementDemo() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const animated = useSyncExternalStore(
    noopSubscribe,
    () => typeof (document as ViewTransitionDocument).startViewTransition === "function",
    () => false,
  );
  const photo = PHOTOS.find((item) => item.id === openId) ?? null;

  const transitionTo = (target: string | null, keep: string) => {
    const doc = document as ViewTransitionDocument;
    if (!doc.startViewTransition) {
      setActive(null);
      setOpenId(target);
      return;
    }
    flushSync(() => setActive(keep));
    const transition = doc.startViewTransition(() => {
      flushSync(() => setOpenId(target));
    });
    void transition.finished.finally(() => setActive(null));
  };

  return (
    <DemoFrame
      hint={
        animated
          ? "画像が同じ位置から詳細へつながって移動します"
          : "このブラウザは移動のアニメーションに未対応です"
      }
    >
      <div className="rounded-md border border-rule bg-white p-3">
        {photo ? (
          <div>
            <button
              type="button"
              onClick={() => transitionTo(null, photo.id)}
              className="focus-ring mb-2 border border-rule-strong px-2 py-0.5 text-[11px] font-bold"
            >
              戻る
            </button>
            <div
              style={active === photo.id ? { viewTransitionName: "demo-shared-photo" } : undefined}
              className={cx("h-20 w-full rounded-sm bg-gradient-to-br", photo.tone)}
            />
            <p className="mt-1 text-xs font-bold">{photo.title}</p>
          </div>
        ) : (
          <ul className="grid grid-cols-3 gap-2">
            {PHOTOS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => transitionTo(item.id, item.id)}
                  className="focus-ring block w-full text-left"
                >
                  <span
                    style={
                      active === item.id ? { viewTransitionName: "demo-shared-photo" } : undefined
                    }
                    className={cx("block h-12 w-full rounded-sm bg-gradient-to-br", item.tone)}
                  />
                  <span className="mt-1 block text-[10px] font-medium">{item.title}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </DemoFrame>
  );
}

const REVEAL_ROWS = ["見出し", "説明文", "画像", "操作ボタン"];

function ScrollRevealDemo() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [seen, setSeen] = useState<number[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => Number((entry.target as HTMLElement).dataset.revealIndex));
        if (visible.length > 0) {
          setSeen((current) => Array.from(new Set([...current, ...visible])));
        }
      },
      { root, threshold: 0.6 },
    );
    root.querySelectorAll<HTMLElement>("[data-reveal-index]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <DemoFrame hint="下へスクロールすると、画面に入った行から順に表示されます">
      <div ref={rootRef} className="h-44 overflow-y-auto rounded-md border border-rule bg-white">
        <div className="px-3 pt-40 pb-3">
          <ul className="space-y-2">
            {REVEAL_ROWS.map((label, index) => {
              const shown = seen.includes(index);
              return (
                <li
                  key={label}
                  data-reveal-index={index}
                  className={cx(
                    "rounded-sm border border-rule bg-surface px-3 py-2 text-xs font-medium transition-all duration-500",
                    shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                  )}
                >
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          if (rootRef.current) {
            rootRef.current.scrollTop = 0;
          }
          setSeen([]);
        }}
        className="focus-ring mt-2 border border-rule-strong px-2 py-0.5 text-[11px] font-bold"
      >
        最初から見る
      </button>
    </DemoFrame>
  );
}

function ParallaxDemo() {
  const [offset, setOffset] = useState(0);

  return (
    <DemoFrame hint="奥の帯だけが手前よりゆっくり動きます">
      <div
        onScroll={(event) => setOffset(event.currentTarget.scrollTop)}
        className="relative h-44 overflow-y-auto rounded-md border border-rule bg-white"
      >
        <div className="relative h-60">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/70 to-ink/10"
            style={{ transform: `translateY(${offset * 0.45}px)` }}
          />
          <div className="relative px-3 pt-16">
            <p className="text-xs font-bold">奥の帯はゆっくり動く</p>
            <p className="mt-1 text-xs text-ink-soft">手前の文章は通常の速さでスクロールします。</p>
            <div className="mt-3 space-y-2">
              {[1, 2, 3, 4].map((row) => (
                <div key={row} className="h-8 rounded-sm border border-rule bg-surface" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}

const SNAP_CARDS = [
  { title: "1枚目", body: "左端から順に表示" },
  { title: "2枚目", body: "止めると中央に吸着" },
  { title: "3枚目", body: "半端な位置で止まらない" },
];

function ScrollSnapDemo() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (track) {
      track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
    }
  };

  return (
    <DemoFrame hint="横にスクロールすると、カードの区切りで止まります">
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth pb-1"
      >
        {SNAP_CARDS.map((card) => (
          <div
            key={card.title}
            className="w-full shrink-0 snap-center rounded-md border border-rule bg-surface p-3"
          >
            <p className="text-xs font-bold">{card.title}</p>
            <p className="mt-1 text-[11px] text-ink-soft">{card.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          className="focus-ring border border-rule-strong px-2 py-0.5 text-[11px] font-bold"
        >
          前へ
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          className="focus-ring border border-rule-strong px-2 py-0.5 text-[11px] font-bold"
        >
          次へ
        </button>
      </div>
    </DemoFrame>
  );
}

const REORDER_ROWS = ["見出し", "本文", "画像", "ボタン"];
const REORDER_ROW_HEIGHT = 48;

function DragReorderDemo() {
  const [items, setItems] = useState(REORDER_ROWS);
  const [drag, setDrag] = useState<{ index: number; dy: number } | null>(null);
  const dragRef = useRef<{ index: number; startY: number } | null>(null);

  const move = (from: number, to: number) => {
    if (from === to) {
      return;
    }
    setItems((current) => {
      const next = [...current];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };

  const finish = (clientY: number) => {
    const started = dragRef.current;
    if (started) {
      const steps = Math.round((clientY - started.startY) / REORDER_ROW_HEIGHT);
      move(started.index, Math.max(0, Math.min(items.length - 1, started.index + steps)));
    }
    dragRef.current = null;
    setDrag(null);
  };

  return (
    <DemoFrame hint="項目をつかんで上下に動かすと、離した位置へ移動します">
      <ul className="space-y-1">
        {items.map((item, index) => (
          <li
            key={item}
            style={
              drag?.index === index
                ? { transform: `translateY(${drag.dy}px)`, zIndex: 10 }
                : undefined
            }
            className={cx(
              "relative flex items-center justify-between rounded-sm border border-rule bg-surface px-2 py-2",
              drag?.index === index && "shadow-lg",
            )}
            onPointerDown={(event) => {
              dragRef.current = { index, startY: event.clientY };
              setDrag({ index, dy: 0 });
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (dragRef.current) {
                setDrag({ index, dy: event.clientY - dragRef.current.startY });
              }
            }}
            onPointerUp={(event) => finish(event.clientY)}
            onPointerCancel={() => {
              dragRef.current = null;
              setDrag(null);
            }}
          >
            <span className="cursor-grab text-xs font-medium">{item}</span>
            <span className="flex gap-1">
              <button
                type="button"
                aria-label={`${item}を上へ`}
                onClick={() => move(index, Math.max(0, index - 1))}
                className="focus-ring border border-rule-strong px-1 text-[11px]"
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`${item}を下へ`}
                onClick={() => move(index, Math.min(items.length - 1, index + 1))}
                className="focus-ring border border-rule-strong px-1 text-[11px]"
              >
                ↓
              </button>
            </span>
          </li>
        ))}
      </ul>
    </DemoFrame>
  );
}

function PressFeedbackDemo() {
  const [pressed, setPressed] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);

  return (
    <DemoFrame hint="押した瞬間に少し縮み、触れた位置から波紋が出ます">
      <div className="flex min-h-24 items-center justify-center rounded-md border border-rule bg-white p-3">
        <button
          type="button"
          onPointerDown={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            setRipple({
              x: event.clientX - rect.left,
              y: event.clientY - rect.top,
              key: Date.now(),
            });
            setPressed(true);
          }}
          onPointerUp={() => setPressed(false)}
          onPointerLeave={() => setPressed(false)}
          onPointerCancel={() => setPressed(false)}
          className={cx(
            "relative overflow-hidden rounded bg-ink px-4 py-2 text-sm font-semibold text-white transition-transform duration-100",
            pressed && "scale-95",
          )}
        >
          保存する
          {ripple ? (
            <span
              key={ripple.key}
              aria-hidden
              onAnimationEnd={() => setRipple(null)}
              style={{ left: ripple.x, top: ripple.y }}
              className="pointer-events-none absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 animate-[ping_450ms_ease-out_1] rounded-full bg-white/50"
            />
          ) : null}
        </button>
      </div>
    </DemoFrame>
  );
}

function ErrorShakeDemo() {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  const submit = () => {
    if (value.trim() !== "") {
      setError(false);
      return;
    }
    setError(true);
    const box = boxRef.current;
    if (box && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      box.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-3px)" },
          { transform: "translateX(3px)" },
          { transform: "translateX(-2px)" },
          { transform: "translateX(0)" },
        ],
        { duration: 280, easing: "ease-in-out" },
      );
    }
  };

  return (
    <DemoFrame hint="空のまま送信すると、入力欄が左右に揺れてエラーを伝えます">
      <div className="rounded-md border border-rule bg-white p-3">
        <div ref={boxRef}>
          <input
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setError(false);
            }}
            aria-invalid={error}
            aria-label="メールアドレス"
            placeholder="メールアドレス"
            className={cx(inputClass, error && "border-wrong")}
          />
        </div>
        <p className={cx("mt-1 text-[11px]", error ? "text-wrong" : "text-ink-soft")}>
          {error ? "メールアドレスを入力してください" : "未入力のまま送信すると揺れます"}
        </p>
        <button
          type="button"
          onClick={submit}
          className="focus-ring mt-2 rounded-sm bg-ink px-3 py-1 text-xs font-bold text-white"
        >
          送信
        </button>
      </div>
    </DemoFrame>
  );
}

function EdgeSwipeBackDemo() {
  const [detail, setDetail] = useState(false);
  const startX = useRef<number | null>(null);
  const [dx, setDx] = useState(0);

  return (
    <DemoFrame hint="詳細画面の左端から右へスワイプすると前の画面へ戻ります">
      <div className="relative h-40 overflow-hidden rounded-md border border-rule bg-white">
        <div className="p-3">
          <p className="text-xs font-bold">一覧</p>
          <button
            type="button"
            onClick={() => setDetail(true)}
            className="focus-ring mt-2 w-full rounded-sm border border-rule bg-surface px-2 py-2 text-left text-xs"
          >
            項目を開く
          </button>
        </div>
        {detail ? (
          <div
            style={{ transform: `translateX(${dx * 0.6}px)` }}
            className="absolute inset-0 bg-paper p-3 shadow-[-8px_0_16px_-12px_rgba(22,25,26,0.4)]"
            onPointerDown={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              if (event.clientX - rect.left < 28) {
                startX.current = event.clientX;
                event.currentTarget.setPointerCapture(event.pointerId);
              }
            }}
            onPointerMove={(event) => {
              if (startX.current !== null) {
                setDx(Math.max(0, event.clientX - startX.current));
              }
            }}
            onPointerUp={() => {
              if (dx > 70) {
                setDetail(false);
              }
              startX.current = null;
              setDx(0);
            }}
            onPointerCancel={() => {
              startX.current = null;
              setDx(0);
            }}
          >
            <p className="text-xs font-bold">詳細</p>
            <p className="mt-2 text-[11px] text-ink-soft">左端から右へ指を滑らせてください。</p>
          </div>
        ) : null}
      </div>
    </DemoFrame>
  );
}

export const MOTION_DEMOS: Record<string, () => React.JSX.Element> = {
  autocomplete: AutocompleteDemo,
  infinitescroll: InfiniteScrollDemo,
  swipeaction: SwipeActionDemo,
  swipetodismiss: SwipeToDismissDemo,
  longpress: LongPressDemo,
  hapticfeedback: HapticFeedbackDemo,
  optimisticui: OptimisticUIDemo,
  sharedelement: SharedElementDemo,
  scrollreveal: ScrollRevealDemo,
  parallax: ParallaxDemo,
  scrollsnap: ScrollSnapDemo,
  dragreorder: DragReorderDemo,
  pressfeedback: PressFeedbackDemo,
  errorshake: ErrorShakeDemo,
  edgeswipeback: EdgeSwipeBackDemo,
};
