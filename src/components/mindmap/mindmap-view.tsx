"use client";

/**
 * MindMapView · the interactive chapter mind map for DSA 2.0.
 *
 * Real HTML/SVG only (no images): rounded foreignObject nodes with serif
 * text, curved cubic-bezier connectors on a white canvas.
 *
 *  - pan (drag), zoom (wheel + pinch + buttons), fit-to-view
 *  - "<" chevron buttons collapse/expand branches with a tween animation
 *  - search across every node (Enter cycles matches, hidden branches
 *    auto-expand), expand-all / collapse-to-topics buttons
 *  - tapping a node opens its side panel (right sheet on desktop, vaul
 *    bottom sheet on mobile)
 *
 * Performance: pan/zoom and the collapse tween write SVG attributes
 * directly through refs (no React state per frame). The layout itself is
 * a pure function of (tree, collapsed, measured sizes).
 */

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Lora } from "next/font/google";
import {
  ChevronsLeft,
  ChevronsRight,
  Search,
  Scan,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { MindMapSpecNode } from "@/content/types";
import {
  allNodes,
  edgePath,
  flatten,
  layoutMindMap,
  measureWidth,
  pathTo,
  styleFor,
  MEASURE_FAMILY,
  type FlatNode,
  type LayoutNode,
  type Measure,
} from "./layout";
import { MindMapPanel } from "./mindmap-panel";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

/* ------------------------------------------------------------------ */
/* Palette · blue ink + red titles on paper white (handwritten notes)  */
/* ------------------------------------------------------------------ */

const EDGE_COLORS = ["#B03028", "#9DB1D4", "#A9BCE0", "#B7C6E4"];
const EDGE_WIDTHS = [2.4, 1.9, 1.5, 1.3];

const NODE_CLASS = [
  "mm-node mm-root",
  "mm-node mm-topic",
  "mm-node mm-sub",
  "mm-node mm-point",
];

const K_MIN = 0.22;
const K_MAX = 2.6;
const ANIM_MS = 300;

interface PT {
  x: number;
  y: number;
}
interface View {
  x: number;
  y: number;
  k: number;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

const plain = (s: string) => s.replace(/<[^>]*>/g, "");

/* ------------------------------------------------------------------ */
/* Client-side measuring cache (module scope: the layout useMemo runs  */
/* during render, so it must not touch React refs)                     */
/* ------------------------------------------------------------------ */

let measureCanvas: CanvasRenderingContext2D | null = null;
let measureFamily: string | null = null;

function resetMeasureFamily() {
  measureFamily = null;
}

const measure: Measure = (text, font) => {
  if (typeof document === "undefined") return measureWidth(text, font);
  if (!measureCanvas) {
    measureCanvas = document.createElement("canvas").getContext("2d");
  }
  const ctx = measureCanvas;
  if (!ctx) return measureWidth(text, font);
  if (measureFamily === null) {
    const probe = document.querySelector(".mm-wrap");
    measureFamily = probe
      ? getComputedStyle(probe).fontFamily
      : MEASURE_FAMILY;
  }
  const fam = measureFamily || MEASURE_FAMILY;
  ctx.font = font.includes(MEASURE_FAMILY)
    ? font.replace(MEASURE_FAMILY, fam)
    : font;
  /* small safety margin for metric differences between fallbacks */
  return ctx.measureText(text).width * 1.02;
};

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function MindMapView({
  root,
  alt,
  hint,
}: {
  root: MindMapSpecNode;
  alt: string;
  hint?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<SVGGElement>(null);
  const nodeEls = useRef(new Map<string, SVGGElement>());
  const edgeEls = useRef(new Map<string, SVGPathElement>());
  const ghostEls = useRef(new Map<string, SVGGElement>());
  const ghostEdgeEls = useRef(new Map<string, SVGPathElement>());

  /** current on-screen positions (updated every animation frame) */
  const live = useRef(new Map<string, PT>());
  /** running animation handle */
  const anim = useRef<number | null>(null);
  /** pan/zoom (applied imperatively) */
  const view = useRef<View>({ x: 0, y: 0, k: 1 });
  const viewAnim = useRef<number | null>(null);
  const layoutRef = useRef<ReturnType<typeof layoutMindMap> | null>(null);
  const pointers = useRef(new Map<number, PT>());
  const pinch = useRef<{ dist: number; mid: PT } | null>(null);
  const dragMoved = useRef(false);

  /** start collapsed to root + topics so the first paint is readable */
  const [collapsed, setCollapsed] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    const walk = (n: typeof root, level: number) => {
      if (level === 1 && n.children?.length) initial.add(n.id);
      (n.children ?? []).forEach((c) => walk(c, level + 1));
    };
    (root.children ?? []).forEach((c) => walk(c, 1));
    return initial;
  });
  /** nodes animating out (kept mounted until the tween finishes) */
  const [ghosts, setGhosts] = useState<LayoutNode[]>([]);
  const [ghostEdges, setGhostEdges] = useState<
    { from: string; to: string; level: number }[]
  >([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [matchIdx, setMatchIdx] = useState(0);
  const [panelOpen, setPanelOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [ready, setReady] = useState(false);
  const [pulse, setPulse] = useState<string | null>(null);

  const flat = useMemo(() => flatten(root), [root]);
  const searchIndex = useMemo(() => allNodes(flat), [flat]);

  /* ---------------- size measurement --------------------------------
   * Canvas ctx.font cannot resolve var(--font-lora), so we measure with
   * Georgia first (SSR-safe estimate) and swap in the real family stack
   * resolved from the live .mm-wrap element once it exists. Bump the
   * measure tick after mount and again when web fonts finish loading.
   */
  const [measureTick, setMeasureTick] = useState(0);

  useEffect(() => {
    let alive = true;
    const bump = () => {
      if (!alive) return;
      resetMeasureFamily(); // re-resolve with the loaded webfont
      setMeasureTick((t) => t + 1);
    };
    const raf = requestAnimationFrame(bump);
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(bump).catch(() => undefined);
    }
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
    };
  }, []);

  const layout = useMemo(
    () => layoutMindMap(flat, collapsed, measure),
    // measureTick re-runs the layout once the serif font is ready so the
    // canvas measurement uses the real glyph widths
    [flat, collapsed, measureTick, measure]
  );
  /* keep a ref to the newest layout for callbacks (fit/zoom) without
     touching refs during render */
  useLayoutEffect(() => {
    layoutRef.current = layout;
  }, [layout]);

  const layoutById = useMemo(() => {
    const m = new Map<string, LayoutNode>();
    layout.nodes.forEach((n) => m.set(n.id, n));
    return m;
  }, [layout]);

  /* ---------------- responsive: side sheet vs bottom sheet ---------- */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setIsMobile(!mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  /* ---------------- view helpers (pan / zoom / fit) ------------------ */

  const applyView = useCallback((next: View, animate = false) => {
    const v = view.current;
    const el = worldRef.current;
    if (!el) return;
    const write = (t: View) => {
      v.x = t.x;
      v.y = t.y;
      v.k = t.k;
      el.setAttribute(
        "transform",
        `translate(${t.x.toFixed(2)} ${t.y.toFixed(2)}) scale(${t.k.toFixed(4)})`
      );
    };
    if (viewAnim.current) cancelAnimationFrame(viewAnim.current);
    if (animate) {
      const from = { ...v };
      const t0 = performance.now();
      const step = (now: number) => {
        const p = easeOutCubic(clamp((now - t0) / 220, 0, 1));
        write({
          x: from.x + (next.x - from.x) * p,
          y: from.y + (next.y - from.y) * p,
          k: from.k + (next.k - from.k) * p,
        });
        if (p < 1) viewAnim.current = requestAnimationFrame(step);
        else viewAnim.current = null;
      };
      viewAnim.current = requestAnimationFrame(step);
    } else {
      write(next);
    }
  }, []);

  const fitToView = useCallback(
    (animate = true, padding = 56) => {
      const el = wrapRef.current;
      const lay = layoutRef.current;
      if (!el || !lay || !lay.nodes.length) return;
      const { width, height } = el.getBoundingClientRect();
      const b = lay.bounds;
      const k = clamp(
        Math.min(
          (width - padding * 2) / Math.max(1, b.maxX - b.minX),
          (height - padding * 2) / Math.max(1, b.maxY - b.minY)
        ),
        K_MIN,
        1.1
      );
      applyView(
        {
          k,
          x: width / 2 - ((b.minX + b.maxX) / 2) * k,
          y: height / 2 - ((b.minY + b.maxY) / 2) * k,
        },
        animate
      );
    },
    [applyView]
  );

  const zoomBy = useCallback(
    (factor: number) => {
      const el = wrapRef.current;
      if (!el) return;
      const { width, height } = el.getBoundingClientRect();
      const v = view.current;
      const k = clamp(v.k * factor, K_MIN, K_MAX);
      const cx = (width / 2 - v.x) / v.k;
      const cy = (height / 2 - v.y) / v.k;
      applyView({ k, x: width / 2 - cx * k, y: height / 2 - cy * k }, true);
    },
    [applyView]
  );

  const centerOn = useCallback(
    (pt: PT) => {
      const el = wrapRef.current;
      if (!el) return;
      const { width, height } = el.getBoundingClientRect();
      const k = view.current.k;
      applyView({ k, x: width / 2 - pt.x * k, y: height / 2 - pt.y * k }, true);
    },
    [applyView]
  );

  /* wheel zoom (non-passive so we can preventDefault) */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const v = view.current;
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const k = clamp(v.k * Math.exp(-e.deltaY * 0.0014), K_MIN, K_MAX);
      const wx = (px - v.x) / v.k;
      const wy = (py - v.y) / v.k;
      applyView({ k, x: px - wx * k, y: py - wy * k });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [applyView]);

  /* pointer pan + pinch */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const pos = (e: PointerEvent): PT => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const onDown = (e: PointerEvent) => {
      pointers.current.set(e.pointerId, pos(e));
      dragMoved.current = false;
      if (pointers.current.size === 2) {
        const [a, b] = [...pointers.current.values()];
        pinch.current = {
          dist: Math.hypot(a.x - b.x, a.y - b.y),
          mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        };
      }
    };

    const onMove = (e: PointerEvent) => {
      if (!pointers.current.has(e.pointerId)) return;
      const prev = pointers.current.get(e.pointerId)!;
      const cur = pos(e);
      pointers.current.set(e.pointerId, cur);

      if (pointers.current.size === 1) {
        if (Math.abs(cur.x - prev.x) + Math.abs(cur.y - prev.y) > 1.5) {
          dragMoved.current = true;
        }
        const v = view.current;
        applyView({
          k: v.k,
          x: v.x + (cur.x - prev.x),
          y: v.y + (cur.y - prev.y),
        });
      } else if (pointers.current.size === 2 && pinch.current) {
        dragMoved.current = true;
        const [a, b] = [...pointers.current.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        const v = view.current;
        if (pinch.current.dist > 4) {
          const k = clamp(v.k * (dist / pinch.current.dist), K_MIN, K_MAX);
          const wx = (mid.x - v.x) / v.k;
          const wy = (mid.y - v.y) / v.k;
          applyView({
            k,
            x: mid.x - wx * k,
            y: mid.y - wy * k,
          });
        }
        pinch.current = { dist, mid };
      }
    };

    const onUp = (e: PointerEvent) => {
      pointers.current.delete(e.pointerId);
      if (pointers.current.size < 2) pinch.current = null;
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerleave", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerleave", onUp);
    };
  }, [applyView]);

  /* ---------------- initial fit + resize ---------------------------- */
  useLayoutEffect(() => {
    if (!ready) return;
    fitToView(false);
  }, [ready, fitToView]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let t = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(() => fitToView(false), 140);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
    };
  }, [fitToView]);

  /* ---------------- collapse / expand tween -------------------------- */

  const animateLayout = useCallback(
    (
      nextLayout: typeof layout,
      exiting: LayoutNode[],
      exitingEdges: { from: string; to: string; level: number }[]
    ) => {
      if (anim.current) cancelAnimationFrame(anim.current);

      const targets = new Map<string, PT>();
      const boxes = new Map<string, number>();
      nextLayout.nodes.forEach((n) => {
        targets.set(n.id, { x: n.x, y: n.y });
        boxes.set(n.id, n.w);
      });

      const entering = new Map<string, PT>();
      nextLayout.nodes.forEach((n) => {
        if (live.current.has(n.id)) return;
        const parentPos =
          (n.parentId ? live.current.get(n.parentId) : undefined) ??
          (n.parentId ? targets.get(n.parentId) : undefined) ?? {
            x: n.x - 120,
            y: n.y,
          };
        entering.set(n.id, parentPos);
      });

      const parentTargets = new Map<string, PT>();
      exiting.forEach((g) => {
        const p = g.parentId ? targets.get(g.parentId) : undefined;
        parentTargets.set(g.id, p ?? { x: g.x, y: g.y });
      });

      const fromPos = new Map<string, PT>();
      live.current.forEach((p, id) => fromPos.set(id, { ...p }));
      entering.forEach((p, id) => fromPos.set(id, { ...p }));
      exiting.forEach((g) => {
        if (!fromPos.has(g.id)) fromPos.set(g.id, { x: g.x, y: g.y });
      });

      const posOf = (id: string, p: number): PT | null => {
        const f = fromPos.get(id);
        const t = targets.get(id) ?? parentTargets.get(id);
        if (!f || !t) return null;
        return { x: f.x + (t.x - f.x) * p, y: f.y + (t.y - f.y) * p };
      };

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const finish = () => {
        live.current = targets;
        nextLayout.nodes.forEach((n) => {
          const g = nodeEls.current.get(n.id);
          if (g) {
            g.setAttribute("transform", `translate(${n.x} ${n.y})`);
            g.style.opacity = "";
          }
          if (!n.parentId) return;
          const parent = nextLayout.nodes.find((m) => m.id === n.parentId);
          const path = edgeEls.current.get(n.id);
          if (parent && path) path.setAttribute("d", edgePath(parent, n));
        });
        /* bail out when already empty: a fresh [] here would re-run the
           layout effect and loop forever */
        setGhosts((prev) => (prev.length ? [] : prev));
        setGhostEdges((prev) => (prev.length ? [] : prev));
      };

      if (
        reduced ||
        (entering.size === 0 && exiting.length === 0 &&
          [...live.current.keys()].every(
            (id) =>
              targets.has(id) &&
              Math.abs(live.current.get(id)!.x - targets.get(id)!.x) < 0.5 &&
              Math.abs(live.current.get(id)!.y - targets.get(id)!.y) < 0.5
          ))
      ) {
        finish();
        return;
      }

      /* entering nodes start at their parent, invisible */
      entering.forEach((from, id) => {
        const g = nodeEls.current.get(id);
        if (g) {
          g.setAttribute("transform", `translate(${from.x} ${from.y})`);
          g.style.opacity = "0";
        }
      });
      exiting.forEach((g) => {
        const el = ghostEls.current.get(g.id);
        if (el) el.style.opacity = "1";
      });

      const t0 = performance.now();
      const cur = new Map<string, PT>();

      const frame = (now: number) => {
        const stillMoving = new Set<string>();
        cur.clear();

        nextLayout.nodes.forEach((n) => {
          const isEntering = entering.has(n.id);
          const raw = isEntering
            ? clamp((now - t0 - 60) / ANIM_MS, 0, 1)
            : clamp((now - t0) / ANIM_MS, 0, 1);
          const p = easeOutCubic(raw);
          const pos = posOf(n.id, p);
          if (!pos) return;
          const g = nodeEls.current.get(n.id);
          if (g) {
            g.setAttribute("transform", `translate(${pos.x} ${pos.y})`);
            if (isEntering) g.style.opacity = String(raw);
          }
          cur.set(n.id, pos);
          if (raw < 1) stillMoving.add(n.id);
        });

        const drawEdge = (
          path: SVGPathElement | undefined,
          fromId: string,
          toId: string
        ) => {
          if (!path) return;
          const a = cur.get(fromId) ?? targets.get(fromId) ?? fromPos.get(fromId);
          const b = cur.get(toId) ?? targets.get(toId) ?? fromPos.get(toId);
          const wa = boxes.get(fromId) ?? 140;
          const wb = boxes.get(toId) ?? 140;
          if (a && b) {
            path.setAttribute(
              "d",
              edgePath({ x: a.x, y: a.y, w: wa }, { x: b.x, y: b.y, w: wb })
            );
          }
        };
        nextLayout.edges.forEach((e) =>
          drawEdge(edgeEls.current.get(e.to), e.from, e.to)
        );
        exitingEdges.forEach((e) =>
          drawEdge(ghostEdgeEls.current.get(e.to), e.from, e.to)
        );

        exiting.forEach((g) => {
          const raw = clamp((now - t0) / ANIM_MS, 0, 1);
          const p = easeOutCubic(raw);
          const f = fromPos.get(g.id) ?? { x: g.x, y: g.y };
          const t = parentTargets.get(g.id) ?? f;
          const pos = { x: f.x + (t.x - f.x) * p, y: f.y + (t.y - f.y) * p };
          cur.set(g.id, pos);
          const el = ghostEls.current.get(g.id);
          if (el) {
            el.setAttribute("transform", `translate(${pos.x} ${pos.y})`);
            el.style.opacity = String(1 - raw);
          }
          if (raw < 1) stillMoving.add(g.id);
        });

        live.current = new Map(cur);

        if (stillMoving.size === 0) {
          finish();
          anim.current = null;
          return;
        }
        anim.current = requestAnimationFrame(frame);
      };
      anim.current = requestAnimationFrame(frame);
    },
    []
  );

  /* run the tween whenever the layout changes */
  const firstLayout = useRef(true);
  useLayoutEffect(() => {
    if (!ready) return;
    if (firstLayout.current) {
      live.current = new Map(
        layout.nodes.map((n) => [n.id, { x: n.x, y: n.y }])
      );
      firstLayout.current = false;
      return;
    }
    animateLayout(layout, ghosts, ghostEdges);
  }, [layout, ready, ghosts, ghostEdges, animateLayout]);

  /* first paint: mark ready once nodes have refs */
  useLayoutEffect(() => {
    if (ready) return;
    const raf = requestAnimationFrame(() => {
      live.current = new Map(
        layout.nodes.map((n) => [n.id, { x: n.x, y: n.y }])
      );
      setReady(true);
    });
    return () => cancelAnimationFrame(raf);
  }, [layout, ready]);

  /* ---------------- search ------------------------------------------ */

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [] as FlatNode[];
    return searchIndex.filter((n) => plain(n.label).toLowerCase().includes(q));
  }, [query, searchIndex]);

  const cycleMatch = useCallback(() => {
    if (!matches.length) return;
    const idx = matchIdx % matches.length;
    const m = matches[idx];
    setCollapsed((prev) => {
      const next = new Set(prev);
      pathTo(flat, m.id).forEach((a) => next.delete(a.id));
      return next;
    });
    setMatchIdx((idx + 1) % Math.max(1, matches.length));
    setPulse(m.id);
    window.setTimeout(() => setPulse(null), 1500);
    window.setTimeout(() => {
      const ln = layoutRef.current?.nodes.find((n) => n.id === m.id);
      if (ln) centerOn({ x: ln.x, y: ln.y });
    }, 90);
  }, [matches, matchIdx, flat, centerOn]);

  /* ---------------- handlers ---------------------------------------- */

  const toggle = useCallback(
    (id: string) => {
      const willCollapse = !collapsed.has(id);
      if (willCollapse) {
        const under = new Set<string>();
        const collect = (n: FlatNode) => {
          under.add(n.id);
          n.children.forEach(collect);
        };
        const find = (n: FlatNode): FlatNode | null => {
          if (n.id === id) return n;
          for (const c of n.children) {
            const r = find(c);
            if (r) return r;
          }
          return null;
        };
        const target = find(flat);
        if (target) target.children.forEach(collect);
        setGhosts(layoutRef.current!.nodes.filter((n) => under.has(n.id)));
        setGhostEdges(
          layoutRef.current!.edges.filter((e) => under.has(e.to))
        );
      } else {
        setGhosts([]);
        setGhostEdges([]);
      }
      setCollapsed((prev) => {
        const next = new Set(prev);
        if (willCollapse) next.add(id);
        else next.delete(id);
        return next;
      });
    },
    [collapsed, flat]
  );

  const expandAll = useCallback(() => {
    setGhosts([]);
    setGhostEdges([]);
    setCollapsed(new Set());
    requestAnimationFrame(() =>
      requestAnimationFrame(() => fitToView(true))
    );
  }, [fitToView]);

  const collapseAll = useCallback(() => {
    const topics = searchIndex.filter((n) => n.level === 1 && n.hasChildren);
    const hidden = new Set(topics.map((t) => t.id));
    const lay = layoutRef.current!;
    setGhosts(lay.nodes.filter((n) => n.level >= 2));
    setGhostEdges(
      lay.edges.filter((e) => {
        const node = lay.nodes.find((n) => n.id === e.to);
        return node ? node.level >= 2 : false;
      })
    );
    setCollapsed(hidden);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => fitToView(true))
    );
  }, [searchIndex, fitToView]);

  const openPanel = useCallback((id: string) => {
    if (dragMoved.current) return;
    setSelected(id);
    setPanelOpen(true);
  }, []);

  const closePanel = useCallback(() => setPanelOpen(false), []);

  /* keyboard: Esc closes panel / clears search */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (panelOpen) closePanel();
        else if (query) setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panelOpen, closePanel, query]);

  const selectedNode = selected
    ? layoutById.get(selected) ?? null
    : null;
  const q = query.trim().toLowerCase();

  /* ---------------- render ------------------------------------------ */

  return (
    <div
      ref={wrapRef}
      className={`mm-wrap relative w-full select-none overflow-hidden rounded-2xl border border-hairline bg-white shadow-card ${lora.variable}`}
      style={{ height: "min(78vh, 720px)", minHeight: 420, touchAction: "none" }}
      role="application"
      aria-label={alt}
    >
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g ref={worldRef}>
          {/* connectors */}
          <g className="mm-edges">
            {layout.edges.map((e) => {
              const from = layoutById.get(e.from);
              const to = layoutById.get(e.to);
              if (!from || !to) return null;
              return (
                <path
                  key={e.to}
                  ref={(el) => {
                    if (el) edgeEls.current.set(e.to, el);
                    else edgeEls.current.delete(e.to);
                  }}
                  d={edgePath(from, to)}
                  fill="none"
                  stroke={EDGE_COLORS[Math.min(e.level, 3)]}
                  strokeWidth={EDGE_WIDTHS[Math.min(e.level, 3)]}
                  strokeLinecap="round"
                />
              );
            })}
            {ghostEdges.map((e) => {
              const from =
                ghosts.find((g) => g.id === e.from) ??
                layoutById.get(e.from);
              const to = ghosts.find((g) => g.id === e.to);
              if (!from || !to) return null;
              return (
                <path
                  key={`x-${e.to}`}
                  ref={(el) => {
                    if (el) ghostEdgeEls.current.set(e.to, el);
                    else ghostEdgeEls.current.delete(e.to);
                  }}
                  d={edgePath(from, to)}
                  fill="none"
                  stroke={EDGE_COLORS[Math.min(e.level, 3)]}
                  strokeWidth={EDGE_WIDTHS[Math.min(e.level, 3)]}
                  strokeLinecap="round"
                />
              );
            })}
          </g>

          {/* ghost (collapsing) nodes */}
          <g>
            {ghosts.map((n) => (
              <g
                key={`x-${n.id}`}
                ref={(el) => {
                  if (el) ghostEls.current.set(n.id, el);
                  else ghostEls.current.delete(n.id);
                }}
                transform={`translate(${n.x} ${n.y})`}
              >
                <foreignObject
                  x={-n.w / 2}
                  y={-n.h / 2}
                  width={n.w}
                  height={n.h}
                  style={{ overflow: "visible" }}
                >
                  <div
                    className={NODE_CLASS[Math.min(n.level, 3)]}
                    style={{ width: n.w, minHeight: n.h }}
                  >
                    <span dangerouslySetInnerHTML={{ __html: n.label }} />
                  </div>
                </foreignObject>
              </g>
            ))}
          </g>

          {/* live nodes */}
          <g>
            {layout.nodes.map((n) => {
              const st = styleFor(n.level);
              const isMatch = !!q && plain(n.label).toLowerCase().includes(q);
              const isSel = n.id === selected;
              return (
                <g
                  key={n.id}
                  ref={(el) => {
                    if (el) nodeEls.current.set(n.id, el);
                    else nodeEls.current.delete(n.id);
                  }}
                  transform={`translate(${n.x} ${n.y})`}
                  className={`mm-g${isMatch ? " mm-hit" : ""}${
                    isSel ? " mm-sel" : ""
                  }${n.id === pulse ? " mm-pulse" : ""}`}
                >
                  <foreignObject
                    x={-n.w / 2}
                    y={-n.h / 2}
                    width={n.w}
                    height={n.h + 24}
                    style={{ overflow: "visible" }}
                  >
                    <div
                      className={NODE_CLASS[Math.min(n.level, 3)]}
                      style={{
                        width: n.w,
                        minHeight: n.h,
                        fontWeight: st.fontWeight,
                        fontSize: st.fontPx,
                        lineHeight: `${st.lineHeight}px`,
                      }}
                    >
                      <button
                        type="button"
                        className="mm-label"
                        onClick={(ev) => {
                          ev.stopPropagation();
                          openPanel(n.id);
                        }}
                        aria-haspopup="dialog"
                      >
                        <span dangerouslySetInnerHTML={{ __html: n.label }} />
                      </button>
                      {n.hasChildren ? (
                        <button
                          type="button"
                          className={`mm-toggle${
                            n.collapsed ? " is-collapsed" : ""
                          }`}
                          onClick={(ev) => {
                            ev.stopPropagation();
                            if (!dragMoved.current) toggle(n.id);
                          }}
                          aria-expanded={!n.collapsed}
                          aria-label={
                            n.collapsed
                              ? `Expand ${n.hiddenCount} hidden nodes`
                              : "Collapse branch"
                          }
                          title={
                            n.collapsed
                              ? `Expand ${n.hiddenCount} hidden nodes`
                              : "Collapse branch"
                          }
                        >
                          <ChevronsLeft
                            className="h-3 w-3"
                            strokeWidth={2.6}
                            aria-hidden
                          />
                          {n.collapsed && n.hiddenCount > 0 ? (
                            <span className="mm-count">{n.hiddenCount}</span>
                          ) : null}
                        </button>
                      ) : null}
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </g>
        </g>
      </svg>

      {/* ---------------- toolbar ---------------- */}
      <div className="pointer-events-none absolute inset-x-2 top-2 z-10 flex flex-col gap-2 sm:inset-x-3 sm:top-3">
        <div className="pointer-events-auto flex items-center gap-1.5">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-xl border border-hairline bg-white/95 px-2 py-1.5 shadow-card backdrop-blur">
            <Search
              className="h-3.5 w-3.5 flex-none text-ink-faint"
              aria-hidden
            />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setMatchIdx(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  cycleMatch();
                }
              }}
              placeholder="Search this chapter…"
              aria-label="Search nodes in this mind map"
              className="mm-search min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-faint"
            />
            {query ? (
              <span
                className="flex-none font-mono text-[10.5px] text-ink-muted"
                aria-live="polite"
              >
                {matches.length
                  ? matchIdx === 0
                    ? `${matches.length} hit${matches.length > 1 ? "s" : ""}`
                    : `${matchIdx}/${matches.length}`
                  : "none"}
              </span>
            ) : null}
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="flex-none rounded-md p-0.5 text-ink-faint transition-colors hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            ) : null}
          </div>
        </div>
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            className="mm-tool"
            onClick={() => fitToView(true)}
            aria-label="Fit map to view"
            title="Fit to view"
          >
            <Scan className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">Fit</span>
          </button>
          <button
            type="button"
            className="mm-tool"
            onClick={() => zoomBy(1.25)}
            aria-label="Zoom in"
            title="Zoom in"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden />
          </button>
          <button
            type="button"
            className="mm-tool"
            onClick={() => zoomBy(0.8)}
            aria-label="Zoom out"
            title="Zoom out"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden />
          </button>
          <span className="mx-0.5 h-4 w-px bg-hairline-strong" aria-hidden />
          <button
            type="button"
            className="mm-tool"
            onClick={expandAll}
            aria-label="Expand all branches"
            title="Expand all"
          >
            <ChevronsRight className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">Expand all</span>
          </button>
          <button
            type="button"
            className="mm-tool"
            onClick={collapseAll}
            aria-label="Collapse to topics"
            title="Collapse to topics"
          >
            <ChevronsLeft className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">Topics only</span>
          </button>
          {hint ? (
            <span className="ml-auto hidden rounded-lg border border-hairline bg-white/95 px-2 py-1 text-[11px] italic text-ink-muted shadow-card backdrop-blur md:inline">
              {hint}
            </span>
          ) : null}
        </div>
      </div>

      {/* legend */}
      <div
        className="pointer-events-none absolute bottom-2 left-2 z-10 hidden rounded-lg border border-hairline bg-white/90 px-2.5 py-1.5 text-[10.5px] leading-relaxed text-ink-muted shadow-card backdrop-blur sm:block"
        aria-hidden
      >
        <span className="mm-dot" style={{ background: "#1E2A78" }} /> chapter
        <span
          className="mm-dot"
          style={{ background: "#fff", borderColor: "#B03028" }}
        />{" "}
        topic
        <span
          className="mm-dot"
          style={{ background: "#EEF2FB", borderColor: "#8FA3C8" }}
        />{" "}
        subtopic
        <span
          className="mm-dot"
          style={{ background: "#fff", borderColor: "#C9D4EA" }}
        />{" "}
        point
        <span className="ml-2 italic">tap a node for details</span>
      </div>

      {/* ---------------- side panel ---------------- */}
      <MindMapPanel
        mobile={isMobile}
        node={selectedNode}
        open={panelOpen && !!selectedNode}
        onClose={closePanel}
      />
    </div>
  );
}
