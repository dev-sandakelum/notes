"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ArrowDownToLine, PlayCircle, RotateCcw } from "lucide-react";
import { StepPlayer } from "./step-player";
import { btnGhost, btnPrimary } from "./viz-ui";

/**
 * Heap player: build a max heap from any array, insert with sift-up,
 * remove the max with sift-down, and run the full heap sort trace:
 * every frame drawn as the complete binary tree AND the array, so the
 * 2i+1 / 2i+2 index formulas become visible. Default data is the
 * lecture's [16, 4, 7, 1, 12, 19] build example.
 */

interface HeapFrame {
  arr: number[];
  /** array indices highlighted this frame */
  active: number[];
  /** nodes already in their final sorted position (tail of array) */
  sortedFrom: number | null;
  desc: string;
}

const parent = (i: number) => Math.floor((i - 1) / 2);

function recordBuild(input: number[]): HeapFrame[] {
  const arr = [...input];
  const frames: HeapFrame[] = [
    {
      arr: [...arr],
      active: [],
      sortedFrom: null,
      desc: `Start: array [${arr.join(", ")}] pictured as a complete binary tree.`,
    },
  ];
  const n = arr.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    // sift-down from node i (heapify), recording swaps
    let cur = i;
    for (;;) {
      const l = 2 * cur + 1;
      const r = 2 * cur + 2;
      let big = cur;
      if (l < n && arr[l] > arr[big]) big = l;
      if (r < n && arr[r] > arr[big]) big = r;
      if (big === cur) {
        frames.push({
          arr: [...arr],
          active: [cur],
          sortedFrom: null,
          desc: `Heapify node ${arr[cur]} (index ${cur}): it is already the largest of its family. Nothing to swap.`,
        });
        break;
      }
      frames.push({
        arr: [...arr],
        active: [cur, big],
        sortedFrom: null,
        desc: `Heapify node ${arr[cur]} (index ${cur}): largest child is ${arr[big]} (index ${big}) → swap.`,
      });
      [arr[cur], arr[big]] = [arr[big], arr[cur]];
      frames.push({
        arr: [...arr],
        active: [cur, big],
        sortedFrom: null,
        desc: `Swapped. ${arr[cur]} moved down to index ${cur}.`,
      });
      cur = big;
    }
  }
  frames.push({
    arr: [...arr],
    active: [],
    sortedFrom: null,
    desc: `Max heap built: [${arr.join(", ")}] · the largest value ${arr[0]} sits at the root.`,
  });
  return frames;
}

function recordInsert(arrIn: number[], value: number): HeapFrame[] {
  const arr = [...arrIn, value];
  const n = arr.length - 1;
  const frames: HeapFrame[] = [
    {
      arr: [...arr],
      active: [n],
      sortedFrom: null,
      desc: `Insert ${value}: it joins at the left-most free spot (index ${n}, lowest level, far left) to keep the shape a complete tree.`,
    },
  ];
  let i = n;
  while (i > 0 && arr[parent(i)] < arr[i]) {
    frames.push({
      arr: [...arr],
      active: [i, parent(i)],
      sortedFrom: null,
      desc: `Order check: parent ${arr[parent(i)]} < ${arr[i]} → swap up.`,
    });
    [arr[i], arr[parent(i)]] = [arr[parent(i)], arr[i]];
    i = parent(i);
  }
  frames.push({
    arr: [...arr],
    active: [],
    sortedFrom: null,
    desc: `Heap property restored. ${value} rests at index ${i}.`,
  });
  return frames;
}

function recordRemoveMax(arrIn: number[]): HeapFrame[] {
  const arr = [...arrIn];
  const n = arr.length;
  const frames: HeapFrame[] = [
    {
      arr: [...arr],
      active: [0],
      sortedFrom: null,
      desc: `Remove the max: the root ${arr[0]} is always the largest element.`,
    },
  ];
  const last = arr[n - 1];
  arr[0] = last;
  arr.pop();
  frames.push({
    arr: [...arr],
    active: [0],
    sortedFrom: null,
    desc: `Move the last element ${last} to the root, then restore the order (sift down).`,
  });
  let cur = 0;
  const size = arr.length;
  for (;;) {
    const l = 2 * cur + 1;
    const r = 2 * cur + 2;
    let big = cur;
    if (l < size && arr[l] > arr[big]) big = l;
    if (r < size && arr[r] > arr[big]) big = r;
    if (big === cur) break;
    [arr[cur], arr[big]] = [arr[big], arr[cur]];
    frames.push({
      arr: [...arr],
      active: [cur, big],
      sortedFrom: null,
      desc: `Sift down: swap ${arr[cur]} with its largest child ${arr[big]}.`,
    });
    cur = big;
  }
  frames.push({
    arr: [...arr],
    active: [],
    sortedFrom: null,
    desc: `Heap restored. Root is now ${arr[0]}.`,
  });
  return frames;
}

function recordHeapSort(input: number[]): HeapFrame[] {
  const frames = recordBuild(input);
  const arr = [...frames[frames.length - 1].arr];
  const n = arr.length;
  const sorted: number[] = [];
  for (let end = n - 1; end > 0; end--) {
    frames.push({
      arr: [...arr],
      active: [0, end],
      sortedFrom: end,
      desc: `Heap sort: swap the root ${arr[0]} with the last heap element ${arr[end]}. ${arr[0]} is now in its final sorted place.`,
    });
    [arr[0], arr[end]] = [arr[end], arr[0]];
    sorted.unshift(arr[end]);
    frames.push({
      arr: [...arr],
      active: [0],
      sortedFrom: end,
      desc: `Shrink the heap by one (size ${end}) and heapify the new root.`,
    });
    let cur = 0;
    for (;;) {
      const l = 2 * cur + 1;
      const r = 2 * cur + 2;
      let big = cur;
      if (l < end && arr[l] > arr[big]) big = l;
      if (r < end && arr[r] > arr[big]) big = r;
      if (big === cur) break;
      [arr[cur], arr[big]] = [arr[big], arr[cur]];
      frames.push({
        arr: [...arr],
        active: [cur, big],
        sortedFrom: end,
        desc: `Heapify: swap ${arr[cur]} down with its largest child.`,
      });
      cur = big;
    }
  }
  sorted.unshift(arr[0]);
  frames.push({
    arr: [...arr],
    active: [],
    sortedFrom: 0,
    desc: `Heap sort complete: [${arr.join(", ")}] · ascending order, exactly the lecture trace 1 4 7 12 16 19 for the build example.`,
  });
  return frames;
}

/* ------------------------------------------------------------------ */
/* Tree + array stage                                                  */
/* ------------------------------------------------------------------ */

function HeapStage({ frame }: { frame: HeapFrame }) {
  const n = frame.arr.length;
  const W = 560;
  const rowH = 74;
  const depth = (i: number) => Math.floor(Math.log2(i + 1));
  const levels = n ? depth(n - 1) + 1 : 0;
  const H = Math.max(150, levels * rowH + 76);
  const pos = (i: number) => {
    const d = depth(i);
    const inLevel = i - (2 ** d - 1);
    const slots = 2 ** d;
    return {
      x: ((inLevel + 0.5) / slots) * W,
      y: 30 + d * rowH,
    };
  };
  const isActive = (i: number) => frame.active.includes(i);
  const isSorted = (i: number) =>
    frame.sortedFrom !== null && i >= frame.sortedFrom;

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H - 40}`} className="w-full" role="img" aria-label="Heap as a binary tree">
        {frame.arr.map((_, i) => {
          const l = 2 * i + 1;
          const r = 2 * i + 2;
          const p = pos(i);
          const lines: ReactNode[] = [];
          [l, r].forEach((c, k) => {
            if (c < n) {
              const cp = pos(c);
              lines.push(
                <line
                  key={`${i}-${k}`}
                  x1={p.x}
                  y1={p.y + 18}
                  x2={cp.x}
                  y2={cp.y - 18}
                  stroke={isActive(i) && isActive(c) ? "#f59e0b" : "#94a3b8"}
                  strokeWidth={isActive(i) && isActive(c) ? 3 : 1.6}
                />
              );
            }
          });
          return <g key={i}>{lines}</g>;
        })}
        {frame.arr.map((v, i) => {
          const p = pos(i);
          const fill = isSorted(i)
            ? "#17864b"
            : isActive(i)
              ? "#f59e0b"
              : "#1e2a78";
          return (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <circle r={18} fill={fill} />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={12.5}
                fontWeight={700}
                fill="#ffffff"
                fontFamily="var(--font-code)"
              >
                {v}
              </text>
              <text
                textAnchor="middle"
                y={31}
                fontSize={9.5}
                fill="#64748b"
                fontFamily="var(--font-code)"
              >
                {i}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-1.5" aria-label="Heap array">
        {frame.arr.map((v, i) => (
          <span
            key={i}
            className={`inline-flex flex-col items-center rounded-md border px-2 py-1 font-mono text-[12px] leading-none ${
              isSorted(i)
                ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                : isActive(i)
                  ? "border-amber-400 bg-amber-50 text-amber-800"
                  : "border-hairline bg-paper-sunken text-ink"
            }`}
          >
            <span className="font-bold">{v}</span>
            <span className="mt-0.5 text-[9px] text-ink-faint">{i}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Player shell                                                        */
/* ------------------------------------------------------------------ */

export function HeapViz({ caption }: { caption?: string }) {
  const [input, setInput] = useState("16 4 7 1 12 19");
  const [insValue, setInsValue] = useState("85");
  const [run, setRun] = useState(() => ({
    frames: recordBuild([16, 4, 7, 1, 12, 19]),
    id: 0,
    label: "Build heap from [16, 4, 7, 1, 12, 19]",
  }));

  const parsed = useMemo(
    () =>
      input
        .trim()
        .split(/[\s,]+/)
        .filter(Boolean)
        .map(Number)
        .filter((v) => Number.isFinite(v)),
    [input]
  );

  const lastFrame = run.frames[run.frames.length - 1];
  const heapLive =
    !!lastFrame && lastFrame.sortedFrom === null && lastFrame.arr.length >= 1;
  const canInsert =
    heapLive &&
    /^\d+$/.test(insValue.trim()) &&
    lastFrame.arr.length < 15;

  const start = (frames: HeapFrame[], label: string) => {
    setRun((r) => ({ frames, id: r.id + 1, label }));
  };

  const canBuild =
    parsed.length >= 3 && parsed.length <= 15 && parsed.every((v) => Number.isInteger(v));

  const toolbar = (
    <div className="flex flex-wrap items-center gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="input-viz w-44 font-mono"
        aria-label="Array values"
        placeholder="e.g. 16 4 7 1 12 19"
      />
      <button
        type="button"
        className={btnPrimary}
        disabled={!canBuild}
        onClick={() =>
          start(
            recordBuild(parsed),
            `Build heap from [${parsed.join(", ")}]`
          )
        }
      >
        <PlayCircle className="h-4 w-4" aria-hidden /> Build heap
      </button>
    </div>
  );

  return (
    <StepPlayer<HeapFrame>
      steps={run.frames}
      describe={(s) => s.desc}
      render={(s) => <HeapStage frame={s} />}
      title="Heap and heap sort player"
      baseInterval={1100}
      resetKey={run.id}
      caption={caption}
      toolbar={toolbar}
      footer={
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-hairline pt-3 no-print">
          <input
            type="number"
            value={insValue}
            onChange={(e) => setInsValue(e.target.value)}
            className="input-viz w-20 font-mono"
            aria-label="Value to insert"
          />
          <button
            type="button"
            className={btnPrimary}
            disabled={!canInsert}
            onClick={() =>
              start(
                recordInsert(lastFrame.arr, Number(insValue)),
                `Insert ${insValue} (sift up)`
              )
            }
          >
            <ArrowDownToLine className="h-4 w-4" aria-hidden /> Insert
          </button>
          <button
            type="button"
            className={btnGhost}
            disabled={!heapLive || lastFrame.arr.length < 2}
            onClick={() =>
              start(recordRemoveMax(lastFrame.arr), "Remove max (sift down)")
            }
          >
            Remove max
          </button>
          <button
            type="button"
            className={btnGhost}
            disabled={!canBuild}
            onClick={() =>
              start(recordHeapSort(parsed), `Heap sort [${parsed.join(", ")}]`)
            }
          >
            <RotateCcw className="h-4 w-4" aria-hidden /> Heap sort
          </button>
          <span className="ml-auto hidden font-mono text-caption text-ink-faint sm:inline">
            {run.label}
          </span>
        </div>
      }
    />
  );
}
