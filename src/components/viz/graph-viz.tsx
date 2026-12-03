"use client";

import { useState } from "react";
import { GitBranch, Route } from "lucide-react";
import { StepPlayer } from "./step-player";
import { btnPrimary } from "./viz-ui";

/**
 * Graph traversal player: BFS (queue, level by level) and DFS (stack,
 * depth wise) on small preset graphs, producing the spanning tree the
 * lecture describes. Every frame shows the frontier (queue or stack),
 * the visited set and the traversal order, so the 6-step BFS and 7-step
 * DFS recipes from Lecture 12 can be followed exactly.
 */

interface GraphPreset {
  id: string;
  name: string;
  directed: boolean;
  /** vertex labels */
  labels: string[];
  /** fixed layout positions (viewBox 460 x 300) */
  pos: [number, number][];
  /** undirected edge list (rendered once); adjacency built from it */
  edges: [number, number][];
}

const PRESETS: GraphPreset[] = [
  {
    id: "classic",
    name: "5 vertices, 6 edges",
    directed: false,
    labels: ["A", "B", "C", "D", "E"],
    pos: [
      [70, 150],
      [180, 70],
      [180, 230],
      [300, 150],
      [410, 150],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [1, 2],
    ],
  },
  {
    id: "course",
    name: "4 vertices (lecture)",
    directed: false,
    labels: ["0", "1", "2", "3"],
    pos: [
      [110, 150],
      [230, 70],
      [230, 230],
      [360, 150],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 2],
    ],
  },
  {
    id: "directed",
    name: "directed graph",
    directed: true,
    labels: ["A", "B", "C", "D", "E"],
    pos: [
      [80, 150],
      [200, 70],
      [200, 230],
      [330, 70],
      [330, 230],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 4],
      [4, 0],
    ],
  },
];

interface GraphFrame {
  preset: GraphPreset;
  visited: number[];
  /** queue (BFS) or stack (DFS) contents, front/top first */
  frontier: number[];
  frontierKind: "queue" | "stack";
  current: number | null;
  order: number[];
  treeEdges: [number, number][];
  activeEdge: [number, number] | null;
  desc: string;
}

function adjacency(p: GraphPreset): number[][] {
  const adj: number[][] = p.labels.map(() => []);
  for (const [a, b] of p.edges) {
    adj[a].push(b);
    if (!p.directed) adj[b].push(a);
  }
  return adj.map((list) => list.sort((x, y) => x - y));
}

function bfsFrames(p: GraphPreset, start: number): GraphFrame[] {
  const adj = adjacency(p);
  const frames: GraphFrame[] = [];
  const visited: number[] = [start];
  const queue: number[] = [start];
  const order: number[] = [];
  const treeEdges: [number, number][] = [];
  const name = (i: number) => p.labels[i];

  frames.push({
    preset: p,
    visited: [],
    frontier: [],
    frontierKind: "queue",
    current: null,
    order: [],
    treeEdges: [],
    activeEdge: null,
    desc: `BFS uses a QUEUE of size ${p.labels.length}. Start at ${name(start)}: visit it and insert it into the queue.`,
  });

  while (queue.length) {
    const u = queue.shift()!;
    order.push(u);
    frames.push({
      preset: p,
      visited: [...visited],
      frontier: [...queue],
      frontierKind: "queue",
      current: u,
      order: [...order],
      treeEdges: [...treeEdges],
      activeEdge: null,
      desc: `Dequeue ${name(u)} from the front. Visit every unvisited neighbour of ${name(u)} and enqueue them.`,
    });
    for (const v of adj[u]) {
      if (!visited.includes(v)) {
        visited.push(v);
        queue.push(v);
        treeEdges.push([u, v]);
        frames.push({
          preset: p,
          visited: [...visited],
          frontier: [...queue],
          frontierKind: "queue",
          current: u,
          order: [...order],
          treeEdges: [...treeEdges],
          activeEdge: [u, v],
          desc: `Neighbour ${name(v)} of ${name(u)}: not visited yet → visit and enqueue.`,
        });
      }
    }
  }
  frames.push({
    preset: p,
    visited: [...visited],
    frontier: [],
    frontierKind: "queue",
    current: null,
    order: [...order],
    treeEdges: [...treeEdges],
    activeEdge: null,
    desc: `Queue empty → BFS order: ${order.map(name).join(" → ")}. The dark edges form the spanning tree (no loops).`,
  });
  return frames;
}

function dfsFrames(p: GraphPreset, start: number): GraphFrame[] {
  const adj = adjacency(p);
  const frames: GraphFrame[] = [];
  const visited: number[] = [];
  const stack: number[] = [start];
  const order: number[] = [];
  const treeEdges: [number, number][] = [];

  const name = (i: number) => p.labels[i];
  frames.push({
    preset: p,
    visited: [],
    frontier: [start],
    frontierKind: "stack",
    current: null,
    order: [],
    treeEdges: [],
    activeEdge: null,
    desc: `DFS uses a STACK of size ${p.labels.length}. Start at ${name(start)}: visit it and push it on the stack.`,
  });

  while (stack.length) {
    const u = stack[stack.length - 1];
    if (!visited.includes(u)) {
      visited.push(u);
      order.push(u);
      frames.push({
        preset: p,
        visited: [...visited],
        frontier: [...stack],
        frontierKind: "stack",
        current: u,
        order: [...order],
        treeEdges: [...treeEdges],
        activeEdge: null,
        desc: `Top of stack is ${name(u)} → visit it.`,
      });
    }
    const next = adj[u].find((v) => !visited.includes(v));
    if (next === undefined) {
      stack.pop();
      frames.push({
        preset: p,
        visited: [...visited],
        frontier: [...stack],
        frontierKind: "stack",
        current: u,
        order: [...order],
        treeEdges: [...treeEdges],
        activeEdge: null,
        desc: `No unvisited neighbour left from ${name(u)} → backtrack: pop it from the stack.`,
      });
    } else {
      stack.push(next);
      treeEdges.push([u, next]);
      frames.push({
        preset: p,
        visited: [...visited],
        frontier: [...stack],
        frontierKind: "stack",
        current: u,
        order: [...order],
        treeEdges: [...treeEdges],
        activeEdge: [u, next],
        desc: `${name(u)} has unvisited neighbour ${name(next)} → push it (go deeper).`,
      });
    }
  }
  frames.push({
    preset: p,
    visited: [...visited],
    frontier: [],
    frontierKind: "stack",
    current: null,
    order: [...order],
    treeEdges: [...treeEdges],
    activeEdge: null,
    desc: `Stack empty → DFS order: ${order.map(name).join(" → ")}. The dark edges form the spanning tree.`,
  });
  return frames;
}

/* ------------------------------------------------------------------ */
/* Stage                                                               */
/* ------------------------------------------------------------------ */

function GraphStage({ frame }: { frame: GraphFrame }) {
  const p = frame.preset;
  const inTree = (a: number, b: number) =>
    frame.treeEdges.some(
      ([x, y]) => (x === a && y === b) || (!p.directed && x === b && y === a)
    );
  const isActive = (a: number, b: number) => {
    if (!frame.activeEdge) return false;
    const [x, y] = frame.activeEdge;
    return (
      (x === a && y === b) || (!p.directed && x === b && y === a)
    );
  };
  const isVisited = (i: number) => frame.visited.includes(i);
  const isCurrent = (i: number) => frame.current === i;

  return (
    <div>
      <svg viewBox="0 0 460 300" className="w-full" role="img" aria-label="Graph traversal state">
        {p.edges.map(([a, b], i) => {
          const [x1, y1] = p.pos[a];
          const [x2, y2] = p.pos[b];
          const tree = inTree(a, b);
          const act = isActive(a, b);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={act ? "#f59e0b" : tree ? "#1e2a78" : "#cbd5e1"}
              strokeWidth={act ? 4 : tree ? 2.6 : 1.6}
              strokeDasharray={p.directed && !tree && !act ? "5 4" : undefined}
            />
          );
        })}
        {p.labels.map((label, i) => {
          const [x, y] = p.pos[i];
          const fill = isCurrent(i)
            ? "#f59e0b"
            : isVisited(i)
              ? "#1e2a78"
              : "#ffffff";
          const stroke = isVisited(i) || isCurrent(i) ? fill : "#94a3b8";
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r={19} fill={fill} stroke={stroke} strokeWidth={2} />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={12}
                fontWeight={700}
                fill={isVisited(i) || isCurrent(i) ? "#ffffff" : "#64748b"}
                fontFamily="var(--font-code)"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 grid gap-1.5 sm:grid-cols-3">
        <div className="rounded-lg border border-hairline bg-paper-sunken px-2.5 py-1.5">
          <p className="font-mono text-[9.5px] uppercase tracking-wide text-ink-faint">
            {frame.frontierKind === "queue" ? "queue (front →)" : "stack (top →)"}
          </p>
          <p className="font-mono text-[13px] font-semibold text-ink">
            {frame.frontier.length
              ? frame.frontier.map((i) => p.labels[i]).join(" · ")
              : "empty"}
          </p>
        </div>
        <div className="rounded-lg border border-hairline bg-paper-sunken px-2.5 py-1.5">
          <p className="font-mono text-[9.5px] uppercase tracking-wide text-ink-faint">visited</p>
          <p className="font-mono text-[13px] font-semibold text-ink">
            {frame.visited.length
              ? frame.visited.map((i) => p.labels[i]).join(" · ")
              : "–"}
          </p>
        </div>
        <div className="rounded-lg border border-hairline bg-paper-sunken px-2.5 py-1.5">
          <p className="font-mono text-[9.5px] uppercase tracking-wide text-ink-faint">order</p>
          <p className="font-mono text-[13px] font-semibold text-ink">
            {frame.order.length
              ? frame.order.map((i) => p.labels[i]).join(" ")
              : "–"}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shell                                                               */
/* ------------------------------------------------------------------ */

export function GraphViz({ caption }: { caption?: string }) {
  const [presetId, setPresetId] = useState("classic");
  const [start, setStart] = useState(0);
  const [run, setRun] = useState(() => ({
    frames: bfsFrames(PRESETS[0], 0),
    id: 0,
    label: "BFS from A",
  }));

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const go = (kind: "bfs" | "dfs", from = start, p = preset) => {
    const frames =
      kind === "bfs" ? bfsFrames(p, from) : dfsFrames(p, from);
    setRun((r) => ({
      frames,
      id: r.id + 1,
      label: `${kind === "bfs" ? "BFS" : "DFS"} from ${p.labels[from]}`,
    }));
  };

  const changePreset = (id: string) => {
    const p = PRESETS.find((x) => x.id === id) ?? PRESETS[0];
    setPresetId(id);
    setStart(0);
    go("bfs", 0, p);
  };

  const toolbar = (
    <div className="flex flex-wrap items-center gap-2">
      <label className="flex items-center gap-1.5 text-caption text-ink-muted">
        <span aria-hidden>Graph</span>
        <select
          value={presetId}
          onChange={(e) => changePreset(e.target.value)}
          className="input-viz w-44"
          aria-label="Preset graph"
        >
          {PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-1.5 text-caption text-ink-muted">
        <span aria-hidden>Start</span>
        <select
          value={start}
          onChange={(e) => {
            const v = Number(e.target.value);
            setStart(v);
            go("bfs", v);
          }}
          className="input-viz w-16 font-mono"
          aria-label="Start vertex"
        >
          {preset.labels.map((l, i) => (
            <option key={i} value={i}>
              {l}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        className={btnPrimary}
        onClick={() => go("bfs")}
      >
        <Route className="h-4 w-4" aria-hidden /> BFS (queue)
      </button>
      <button
        type="button"
        className={btnPrimary}
        onClick={() => go("dfs")}
      >
        <GitBranch className="h-4 w-4" aria-hidden /> DFS (stack)
      </button>
    </div>
  );

  return (
    <StepPlayer<GraphFrame>
      steps={run.frames}
      describe={(s) => s.desc}
      render={(s) => <GraphStage frame={s} />}
      title="BFS and DFS graph traversal player"
      baseInterval={1300}
      resetKey={run.id}
      caption={caption}
      toolbar={toolbar}
      stageMinHeight={300}
    />
  );
}
