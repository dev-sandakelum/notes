/**
 * Left-to-right tidy layout for the DSA 2.0 mind maps.
 *
 * The map is a strict tree (root > topic > subtopic > point), so a classic
 * two-pass tidy layout is enough · no dagre needed:
 *
 *   1. measure every visible node (word-wrapped label → w × h box)
 *   2. columns: one x band per level, advanced by the widest node of the
 *      previous level plus a per-level horizontal gap
 *   3. y positions: children are stacked under their parent with a
 *      per-level sibling gap; the parent is centred on its children span;
 *      subtree heights always cover the parent box, so nothing can overlap
 *
 * Sizes are computed with a canvas measureText when available (browser)
 * and a deterministic character-width estimate on the server/first paint.
 */

import type { MindMapPanel, MindMapSpecNode } from "@/content/types";

/* ------------------------------------------------------------------ */
/* Level styles · the handwritten-note palette (blue ink, red titles)  */
/* ------------------------------------------------------------------ */

export interface LevelStyle {
  fontPx: number;
  fontWeight: number;
  lineHeight: number;
  padX: number;
  padY: number;
  minW: number;
  maxW: number;
  /** border width (adds to both box w and h) */
  border: number;
  /** extra right padding reserved for the collapse chevron */
  btnPad: number;
}

/** Root (ink blue), topic (red title), subtopic (paper tint), point. */
export const LEVEL_STYLES: LevelStyle[] = [
  { fontPx: 17, fontWeight: 700, lineHeight: 25, padX: 20, padY: 13, minW: 120, maxW: 250, border: 0, btnPad: 30 },
  { fontPx: 14.5, fontWeight: 700, lineHeight: 20, padX: 14, padY: 10, minW: 96, maxW: 210, border: 2, btnPad: 26 },
  { fontPx: 13.5, fontWeight: 600, lineHeight: 19, padX: 12, padY: 8, minW: 80, maxW: 200, border: 1.5, btnPad: 24 },
  { fontPx: 12.5, fontWeight: 500, lineHeight: 17, padX: 10, padY: 7, minW: 60, maxW: 195, border: 1, btnPad: 22 },
];

/** Horizontal gap between column i and i+1 (index = parent level). */
const COL_GAP = [96, 72, 58, 52];
/** Vertical sibling gap, indexed by the CHILD level. */
const ROW_GAP = [0, 26, 14, 9, 9];

export function styleFor(level: number): LevelStyle {
  return LEVEL_STYLES[Math.min(level, LEVEL_STYLES.length - 1)];
}

/* ------------------------------------------------------------------ */
/* Node model                                                          */
/* ------------------------------------------------------------------ */

export interface MMNode {
  id: string;
  label: string;
  level: number;
  parentId: string | null;
  panel?: MindMapPanel;
  hasChildren: boolean;
  hiddenCount: number;
}

export interface MMBox {
  /** centre position in map units */
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface LayoutNode extends MMNode, MMBox {
  collapsed: boolean;
}

export interface LayoutEdge {
  from: string;
  to: string;
  /** parent level · drives stroke colour and width */
  level: number;
}

export interface LayoutResult {
  nodes: LayoutNode[];
  edges: LayoutEdge[];
  bounds: { minX: number; minY: number; maxX: number; maxY: number };
}

/* ------------------------------------------------------------------ */
/* Measuring                                                           */
/* ------------------------------------------------------------------ */

export type Measure = (text: string, font: string) => number;

let canvasCtx: CanvasRenderingContext2D | null = null;

/** Browser-only precise measurement; falls back to an estimate. */
export function measureWidth(text: string, font: string): number {
  if (typeof document !== "undefined") {
    if (!canvasCtx) {
      const c = document.createElement("canvas");
      canvasCtx = c.getContext("2d");
    }
    if (canvasCtx) {
      canvasCtx.font = font;
      return canvasCtx.measureText(text).width;
    }
  }
  // deterministic estimate: avg glyph ≈ 0.55 em for serif text
  const px = Number(/(\d+(?:\.\d+)?)px/.exec(font)?.[1] ?? 13);
  return text.length * px * 0.55;
}

/** Strip inline HTML tags so <b>BST</b> measures as "BST". */
function plain(label: string): string {
  return label.replace(/<[^>]*>/g, "");
}

/** Canvas-safe measuring font (var() is NOT valid inside ctx.font, so
 *  the real family is swapped in by the client measure wrapper). */
export const MEASURE_FAMILY = 'Georgia, "Times New Roman", serif';

export function fontSpec(st: LevelStyle): string {
  return `${st.fontWeight} ${st.fontPx}px ${MEASURE_FAMILY}`;
}

/** Greedy word wrap; returns the wrapped lines. */
export function wrapText(
  label: string,
  st: LevelStyle,
  measure: Measure
): string[] {
  const text = plain(label).trim();
  const maxTextW = st.maxW - st.padX * 2 - st.btnPad;
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const candidate = line ? `${line} ${w}` : w;
    if (measure(candidate, fontSpec(st)) <= maxTextW || !line) {
      line = candidate;
    } else {
      lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

export function measureNode(
  label: string,
  level: number,
  measure: Measure
): { w: number; h: number; lines: string[] } {
  const st = styleFor(level);
  const lines = wrapText(label, st, measure);
  const textW = Math.max(...lines.map((l) => measure(l, fontSpec(st))));
  const w = Math.min(
    st.maxW,
    Math.max(st.minW, Math.ceil(textW) + st.padX * 2 + st.btnPad)
  );
  const h = lines.length * st.lineHeight + st.padY * 2 + st.border * 2;
  return { w, h, lines };
}

/* ------------------------------------------------------------------ */
/* Flatten helpers                                                     */
/* ------------------------------------------------------------------ */

export interface FlatNode extends MMNode {
  children: FlatNode[];
}

export function flatten(root: MindMapSpecNode): FlatNode {
  const walk = (n: MindMapSpecNode, level: number, parentId: string | null): FlatNode => {
    const kids = (n.children ?? []).map((c) => walk(c, level + 1, n.id));
    const countDescendants = (list: FlatNode[]): number =>
      list.reduce((s, k) => s + 1 + countDescendants(k.children), 0);
    return {
      id: n.id,
      label: n.label,
      level,
      parentId,
      panel: n.panel,
      hasChildren: kids.length > 0,
      hiddenCount: countDescendants(kids),
      children: kids,
    };
  };
  return walk(root, 0, null);
}

/** Every node in the full tree (search index). */
export function allNodes(flat: FlatNode): FlatNode[] {
  const out: FlatNode[] = [];
  const walk = (n: FlatNode) => {
    out.push(n);
    n.children.forEach(walk);
  };
  walk(flat);
  return out;
}

/** Ancestor chain from root to `id` (excluding `id` itself), or []. */
export function pathTo(flat: FlatNode, id: string): FlatNode[] {
  const walk = (n: FlatNode, trail: FlatNode[]): FlatNode[] | null => {
    if (n.id === id) return trail;
    for (const c of n.children) {
      const hit = walk(c, [...trail, n]);
      if (hit) return hit;
    }
    return null;
  };
  return walk(flat, []) ?? [];
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

interface Sub {
  node: FlatNode;
  w: number;
  h: number;
  /** centre y, relative to the subtree top */
  y: number;
  /** total subtree height (>= own h) */
  height: number;
  kids: Sub[];
  /** offset of this subtree's top inside the parent (set during build) */
  relTop: number;
}

export function layoutMindMap(
  flat: FlatNode,
  collapsed: Set<string>,
  measure: Measure = measureWidth
): LayoutResult {
  /* --- pass 1: sizes + relative subtree layouts (y relative to top 0) --- */
  const build = (n: FlatNode): Sub => {
    const { w, h } = measureNode(n.label, n.level, measure);
    const isCollapsed = collapsed.has(n.id);
    const kids: Sub[] = [];
    let span = 0;
    const gap = ROW_GAP[Math.min(n.level + 1, ROW_GAP.length - 1)];
    if (!isCollapsed) {
      for (const c of n.children) kids.push(build(c));
      span =
        kids.reduce((s, k) => s + k.height, 0) +
        gap * Math.max(0, kids.length - 1);
    }
    const height = Math.max(h, span);
    let y = height / 2;
    if (kids.length) {
      let top = (height - span) / 2;
      for (const k of kids) {
        k.relTop = top;
        top += k.height + gap;
      }
      const first = kids[0];
      const last = kids[kids.length - 1];
      y = (first.y + first.relTop + last.y + last.relTop) / 2;
    }
    return { node: n, w, h, y, height, kids, relTop: 0 };
  };

  const rootSub = build(flat);

  /* --- pass 2: column x positions (widest box per level) --- */
  const colW = new Map<number, number>();
  const scan = (s: Sub) => {
    colW.set(s.node.level, Math.max(colW.get(s.node.level) ?? 0, s.w));
    s.kids.forEach(scan);
  };
  scan(rootSub);
  const colX = new Map<number, number>();
  let x = 0;
  const maxLevel = Math.max(...colW.keys());
  for (let lv = 0; lv <= maxLevel; lv++) {
    const w = colW.get(lv) ?? 0;
    colX.set(lv, x + w / 2);
    const gap = COL_GAP[Math.min(lv, COL_GAP.length - 1)];
    x += w + gap;
  }

  /* --- pass 3: absolute positions --- */
  const nodes: LayoutNode[] = [];
  const edges: LayoutEdge[] = [];
  const place = (s: Sub, top: number, parentId: string | null) => {
    nodes.push({
      id: s.node.id,
      label: s.node.label,
      level: s.node.level,
      parentId,
      panel: s.node.panel,
      hasChildren: s.node.hasChildren,
      hiddenCount: s.node.hiddenCount,
      collapsed: collapsed.has(s.node.id),
      x: colX.get(s.node.level) ?? 0,
      y: top + s.y,
      w: s.w,
      h: s.h,
    });
    for (const k of s.kids) {
      edges.push({ from: s.node.id, to: k.node.id, level: s.node.level });
      place(k, top + k.relTop, s.node.id);
    }
  };
  place(rootSub, 0, null);

  const bounds = nodes.reduce(
    (b, n) => ({
      minX: Math.min(b.minX, n.x - n.w / 2),
      minY: Math.min(b.minY, n.y - n.h / 2),
      maxX: Math.max(b.maxX, n.x + n.w / 2),
      maxY: Math.max(b.maxY, n.y + n.h / 2),
    }),
    { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }
  );

  return { nodes, edges, bounds };
}

/** Cubic bezier connector from a parent's right edge to a child's left edge. */
export function edgePath(
  p: { x: number; y: number; w: number },
  c: { x: number; y: number; w: number }
): string {
  const x1 = p.x + p.w / 2;
  const y1 = p.y;
  const x2 = c.x - c.w / 2;
  const y2 = c.y;
  const dx = Math.min(90, Math.max(36, (x2 - x1) * 0.55));
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}
