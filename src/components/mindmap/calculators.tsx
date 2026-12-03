"use client";

/**
 * MindCalculator · live, input-driven mini calculators for the mind map
 * side panel. One component per CalculatorKind; every one of them
 * validates user input (red inline error, never a crash) and recomputes
 * on every keystroke.
 *
 * All formulas are the ones taught in the course (see each calculator's
 * comment for the source lecture).
 */

import { useMemo, useState, type ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import type { CalculatorKind } from "@/content/types";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function Err({ msg }: { msg: string }) {
  if (!msg) return null;
  return (
    <p className="mm-calc-err" role="alert">
      <AlertCircle className="h-3.5 w-3.5 flex-none" aria-hidden />
      {msg}
    </p>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div className="mm-calc-row">{children}</div>;
}

function NumField({
  label,
  value,
  onChange,
  width = "w-24",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  width?: string;
}) {
  return (
    <label className="mm-field">
      <span className="mm-field-l">{label}</span>
      <input
        type="text"
        inputMode="numeric"
        className={`input-viz ${width}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
      />
    </label>
  );
}

function Out({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "ok" | "warn";
}) {
  return (
    <div className={`mm-out${tone ? ` is-${tone}` : ""}`}>
      <span className="mm-out-l">{label}</span>
      <span className="mm-out-v">{value}</span>
    </div>
  );
}

/** Strict non-negative integer parse; null when invalid. */
function intOr(s: string): number | null {
  const t = s.trim();
  if (!/^\d+$/.test(t)) return null;
  const v = Number(t);
  return Number.isSafeInteger(v) ? v : null;
}

function fmt(x: number): string {
  if (!Number.isFinite(x)) return "–";
  if (Math.abs(x) >= 1e15) return x.toExponential(3).replace("e+", " × 10^");
  return x.toLocaleString("en-US");
}

function isPrime(m: number): boolean {
  if (m < 2) return false;
  if (m % 2 === 0) return m === 2;
  for (let i = 3; i * i <= m; i += 2) if (m % i === 0) return false;
  return true;
}

/* ------------------------------------------------------------------ */
/* 1. structSize · C data-type byte sizes (course slide: int 2, float 4,
/*    char 1, double 6 or 8; we use the 8-byte 64-bit value)           */
/* ------------------------------------------------------------------ */

function StructSize() {
  const [ni, setNi] = useState("2");
  const [nf, setNf] = useState("1");
  const [nc, setNc] = useState("4");
  const [nd, setNd] = useState("0");

  const i = intOr(ni), f = intOr(nf), c = intOr(nc), d = intOr(nd);
  const bad = (v: number | null) => v === null || v > 50;
  const err =
    bad(i) || bad(f) || bad(c) || bad(d)
      ? "Enter whole numbers of fields (0 to 50)."
      : i! + f! + c! + d! === 0
        ? "Add at least one field."
        : "";

  const total = err ? null : i! * 2 + f! * 4 + c! * 1 + d! * 8;

  return (
    <div>
      <Row>
        <NumField label="int fields" value={ni} onChange={setNi} width="w-16" />
        <NumField label="float" value={nf} onChange={setNf} width="w-16" />
        <NumField label="char" value={nc} onChange={setNc} width="w-16" />
        <NumField label="double" value={nd} onChange={setNd} width="w-16" />
      </Row>
      <Err msg={err} />
      {total !== null ? (
        <>
          <Row>
            <Out label="int × 2 B" value={`${i} × 2 = ${fmt(i! * 2)} B`} />
            <Out label="float × 4 B" value={`${f} × 4 = ${fmt(f! * 4)} B`} />
          </Row>
          <Row>
            <Out label="char × 1 B" value={`${c} × 1 = ${fmt(c!)} B`} />
            <Out label="double × 8 B" value={`${d} × 8 = ${fmt(d! * 8)} B`} />
          </Row>
          <Row>
            <Out label="struct size" value={`${fmt(total)} bytes`} tone="ok" />
          </Row>
          <p className="mm-calc-hint">
            Course sizes: int 2, float 4, char 1, double 6–8 (64-bit uses 8).
            No padding is considered.
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. growth · operation counts at input n                             */
/* ------------------------------------------------------------------ */

function Growth() {
  const [ns, setNs] = useState("1000");
  const n = intOr(ns);
  const err =
    n === null
      ? "Enter a whole number."
      : n < 2
        ? "Use n of 2 or more."
        : n > 1e12
          ? "Keep n at 10^12 or below."
          : "";
  const v = err ? 0 : n!;
  const log2n = Math.log2(v);
  return (
    <div>
      <Row>
        <NumField label="input size n" value={ns} onChange={setNs} width="w-28" />
      </Row>
      <Err msg={err} />
      {!err ? (
        <>
          <Row>
            <Out label="O(1) constant" value="1" />
            <Out label="O(log n) binary search" value={fmt(Math.ceil(log2n))} />
          </Row>
          <Row>
            <Out label="O(n) linear search" value={fmt(v)} />
            <Out label="O(n log n) merge sort" value={fmt(v * log2n)} />
          </Row>
          <Row>
            <Out label="O(n²) bubble sort" value={fmt(v * v)} />
            <Out label="O(2ⁿ)" value={v <= 62 ? fmt(2 ** v) : "way too big"} tone="warn" />
          </Row>
          {v >= 100 ? (
            <Row>
              <Out
                label="n² ÷ n log n"
                value={`${fmt((v * v) / (v * log2n))}× more work`}
                tone="warn"
              />
            </Row>
          ) : null}
          <p className="mm-calc-hint">
            Compare: for n = 1000, an n² sort does about 1,000,000 units of
            work while merge sort does about 10,000.
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. postfixEval · step-by-step postfix evaluation with a stack        */
/* ------------------------------------------------------------------ */

function PostfixEval() {
  const [expr, setExpr] = useState("1 2 4 * + 3 +");
  const { err, steps, result } = (() => {
    const tokens = expr.trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return { err: "Enter a postfix expression.", steps: [], result: null };
    const st: number[] = [];
    const steps: { tok: string; act: string; stack: string }[] = [];
    for (const t of tokens) {
      if (/^\d+$/.test(t)) {
        st.push(Number(t));
        steps.push({ tok: t, act: "push operand", stack: [...st].reverse().join(" ") });
      } else if (["+", "-", "*", "/", "%"].includes(t)) {
        if (st.length < 2) return { err: `Not enough operands for "${t}".`, steps: [], result: null };
        const b = st.pop()!;
        const a = st.pop()!;
        if ((t === "/" || t === "%") && b === 0)
          return { err: "Division by zero.", steps: [], result: null };
        const r = t === "+" ? a + b : t === "-" ? a - b : t === "*" ? a * b : t === "/" ? a / b : a % b;
        st.push(r);
        steps.push({ tok: t, act: `${a} ${t} ${b} = ${r}`, stack: [...st].reverse().join(" ") });
      } else {
        return { err: `Unknown token "${t}". Use numbers and + - * / %`, steps: [], result: null };
      }
    }
    if (st.length !== 1)
      return { err: "Too many operands left; exactly one result should remain.", steps: [], result: null };
    return { err: "", steps, result: st[0] };
  })();

  return (
    <div>
      <Row>
        <label className="mm-field flex-1">
          <span className="mm-field-l">postfix expression</span>
          <input
            className="input-viz w-full"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            aria-label="postfix expression"
            placeholder="e.g. 1 2 4 * + 3 +"
          />
        </label>
      </Row>
      <Err msg={err} />
      {!err && result !== null ? (
        <>
          <div className="mm-mini-table">
            <div className="mm-mt-head">
              <span>token</span>
              <span>action</span>
              <span>stack (top → bottom)</span>
            </div>
            {steps.map((s, i) => (
              <div key={i} className="mm-mt-row">
                <span className="font-mono">{s.tok}</span>
                <span>{s.act}</span>
                <span className="font-mono">{s.stack}</span>
              </div>
            ))}
          </div>
          <Row>
            <Out label="result" value={String(result)} tone="ok" />
          </Row>
          <p className="mm-calc-hint">
            Operands are pushed; each operator pops two, computes, pushes the
            result. The lecture example 1 2 4 * + 3 + gives 12.
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. decToBin · decimal → binary through repeated division            */
/* ------------------------------------------------------------------ */

function DecToBin() {
  const [ns, setNs] = useState("27");
  const n = intOr(ns);
  const err =
    n === null ? "Enter a whole number." : n > 65535 ? "Keep it at 65535 or below." : "";
  const rows: { div: number; q: number; r: number }[] = [];
  let bin = "";
  if (!err) {
    let v = n!;
    do {
      rows.push({ div: v, q: Math.floor(v / 2), r: v % 2 });
      v = Math.floor(v / 2);
    } while (v > 0);
    bin = rows.map((r) => r.r).join("");
  }
  return (
    <div>
      <Row>
        <NumField label="decimal number" value={ns} onChange={setNs} width="w-28" />
      </Row>
      <Err msg={err} />
      {!err ? (
        <>
          <div className="mm-mini-table">
            <div className="mm-mt-head">
              <span>divide</span>
              <span>quotient</span>
              <span>remainder</span>
            </div>
            {rows.map((r, i) => (
              <div key={i} className="mm-mt-row">
                <span className="font-mono">{r.div} ÷ 2</span>
                <span className="font-mono">{r.q}</span>
                <span className="font-mono">{r.r}</span>
              </div>
            ))}
          </div>
          <Row>
            <Out label="binary (remainders, last first)" value={bin} tone="ok" />
          </Row>
          <p className="mm-calc-hint">
            Push each remainder on a stack, then pop all: 27 becomes 11011.
            (Lab 2 prints 1101 for 27, a known typo.)
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. queueIndex · circular queue status from SIZE / front / rear       */
/* ------------------------------------------------------------------ */

function QueueIndex() {
  const [ss, setSs] = useState("5");
  const [fs, setFs] = useState("0");
  const [rs, setRs] = useState("3");

  const { err, state } = useMemo(() => {
    const S = intOr(ss), F = intOr(fs), R = intOr(rs);
    if (S === null || F === null || R === null)
      return { err: "Enter whole numbers.", state: null };
    if (S < 2 || S > 100) return { err: "SIZE must be 2 to 100.", state: null };
    if (F < -1 || F >= S || R < -1 || R >= S)
      return { err: `front/rear must be -1 or 0 to ${S - 1}.`, state: null };
    const isEmpty = F === -1 && R === -1;
    if ((F === -1) !== (R === -1))
      return { err: "Invalid state: front and rear must both be -1 (empty) or both valid.", state: null };
    if (!isEmpty && F > R + 1)
      return { err: "Invalid state: rear is too far behind front (gap).", state: null };
    const isFull = (F === 0 && R === S - 1) || (F === R + 1);
    const count = isEmpty ? 0 : F <= R ? R - F + 1 : S - F + R + 1;
    const nextEnq = isFull
      ? "blocked: FULL"
      : isEmpty
        ? "0 (front also becomes 0)"
        : R === S - 1
          ? "0 (wraps around)"
          : String(R + 1);
    const nextDeq = isEmpty ? "blocked: EMPTY" : String(F);
    return { err: "", state: { isEmpty, isFull, count, nextEnq, nextDeq } };
  }, [ss, fs, rs]);

  return (
    <div>
      <Row>
        <NumField label="SIZE" value={ss} onChange={setSs} width="w-16" />
        <NumField label="front" value={fs} onChange={setFs} width="w-16" />
        <NumField label="rear" value={rs} onChange={setRs} width="w-16" />
      </Row>
      <Err msg={err} />
      {!err && state ? (
        <>
          <Row>
            <Out
              label="status"
              value={state.isEmpty ? "EMPTY" : state.isFull ? "FULL" : "partly filled"}
              tone={state.isEmpty || state.isFull ? "warn" : "ok"}
            />
            <Out label="count" value={String(state.count)} />
          </Row>
          <Row>
            <Out label="next enqueue at" value={state.nextEnq} />
            <Out label="next dequeue at" value={state.nextDeq} />
          </Row>
          <p className="mm-calc-hint">
            Lab convention: empty is front = rear = −1; FULL test is
            (front == 0 && rear == SIZE−1) || (front == rear+1).
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. llHop · linked list has no random access                         */
/* ------------------------------------------------------------------ */

function LlHop() {
  const [is, setIs] = useState("4");
  const [ns, setNs] = useState("6");
  const i = intOr(is), n = intOr(ns);
  const err =
    i === null || n === null
      ? "Enter whole numbers."
      : n < 1 || n > 1000
        ? "List length must be 1 to 1000."
        : i >= n
          ? `Index ${i} is outside a list of ${n} nodes.`
          : "";
  return (
    <div>
      <Row>
        <NumField label="node index (0-based)" value={is} onChange={setIs} width="w-20" />
        <NumField label="list length" value={ns} onChange={setNs} width="w-20" />
      </Row>
      <Err msg={err} />
      {!err ? (
        <>
          <Row>
            <Out label="hops from head" value={`${i} hop${i === 1 ? "" : "s"}`} tone="ok" />
            <Out label="array access" value="1 step (arr[i])" />
          </Row>
          <p className="mm-calc-hint">
            A linked list must walk node by node from the head, so reaching
            index {i} takes {i} hops and binary search is impossible.
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 7. treeCapacity · 2^L − 1 nodes, log2(N+1) levels                   */
/* ------------------------------------------------------------------ */

function TreeCapacity() {
  const [ls, setLs] = useState("4");
  const [ns, setNs] = useState("15");
  const L = intOr(ls), N = intOr(ns);
  const errL = L === null ? "" : L < 1 || L > 20 ? "Levels must be 1 to 20." : "";
  const errN = N === null ? "" : N < 1 || N > 1e6 ? "Nodes must be 1 to 10^6." : "";
  return (
    <div>
      <Row>
        <NumField label="levels L" value={ls} onChange={setLs} width="w-20" />
        <NumField label="or nodes N" value={ns} onChange={setNs} width="w-24" />
      </Row>
      <Err msg={errL || errN} />
      {!errL && L ? (
        <Row>
          <Out label="max nodes (2^L − 1)" value={fmt(2 ** L - 1)} />
          <Out label="nodes on last level" value={fmt(2 ** (L - 1))} />
          <Out label="height (links)" value={String(L - 1)} />
        </Row>
      ) : null}
      {!errN && N ? (
        <Row>
          <Out
            label="min levels for N nodes"
            value={String(Math.ceil(Math.log2(N + 1)))}
            tone="ok"
          />
          <Out label="worst-case search (balanced)" value={`${Math.ceil(Math.log2(N + 1))} visits`} />
        </Row>
      ) : null}
      <p className="mm-calc-hint">
        L levels hold at most 2^L − 1 nodes; a balanced tree of N nodes
        needs log2(N+1) levels, so search visits at most that many nodes.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 8. logCompare · linked list vs balanced binary tree                 */
/* ------------------------------------------------------------------ */

function LogCompare() {
  const [ns, setNs] = useState("1024");
  const n = intOr(ns);
  const err = n === null ? "Enter a whole number." : n < 1 || n > 1e9 ? "Use 1 to 10^9." : "";
  const v = err ? 0 : n!;
  const tree = Math.ceil(Math.log2(v + 1));
  const table = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024];
  return (
    <div>
      <Row>
        <NumField label="items N" value={ns} onChange={setNs} width="w-28" />
      </Row>
      <Err msg={err} />
      {!err ? (
        <>
          <Row>
            <Out label="linked list worst case" value={`${fmt(v)} visits`} tone="warn" />
            <Out label="balanced tree" value={`${tree} visit${tree === 1 ? "" : "s"}`} tone="ok" />
          </Row>
          <div className="mm-mini-table">
            <div className="mm-mt-head">
              <span>N</span>
              <span>log2(N+1)</span>
            </div>
            {table.map((t) => (
              <div key={t} className={`mm-mt-row${t === v ? " is-hl" : ""}`}>
                <span className="font-mono">{fmt(t)}</span>
                <span className="font-mono">{Math.ceil(Math.log2(t + 1))}</span>
              </div>
            ))}
          </div>
          <p className="mm-calc-hint">
            The course table: 1024 items need 1024 list visits but only 10
            balanced-tree visits. (Slide lists 8192 → 14; the correct value
            is 13.)
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 9. bstSearch · build a BST, then walk the search path               */
/* ------------------------------------------------------------------ */

function BstSearch() {
  const [keys, setKeys] = useState("50 25 76 65 59");
  const [ts, setTs] = useState("63");

  const { err, out } = useMemo(() => {
    const parts = keys.trim().split(/[\s,]+/).filter(Boolean);
    if (!parts.length) return { err: "Enter some keys.", out: null };
    if (parts.length > 15) return { err: "Use at most 15 keys.", out: null };
    const nums: number[] = [];
    for (const p of parts) {
      const v = intOr(p);
      if (v === null) return { err: `"${p}" is not a whole number.`, out: null };
      if (nums.includes(v)) return { err: `Duplicate key ${v} (BSTs keep unique keys).`, out: null };
      nums.push(v);
    }
    const t = intOr(ts);
    if (t === null) return { err: "Enter a whole-number target.", out: null };

    /* build by insertion */
    type N = { v: number; l: N | null; r: N | null };
    let root: N | null = null;
    for (const k of nums) {
      const node: N = { v: k, l: null, r: null };
      if (!root) root = node;
      else {
        let cur = root;
        for (;;) {
          if (k < cur.v) {
            if (!cur.l) { cur.l = node; break; }
            cur = cur.l;
          } else {
            if (!cur.r) { cur.r = node; break; }
            cur = cur.r;
          }
        }
      }
    }

    /* search */
    const path: number[] = [];
    let cur = root;
    let found = false;
    while (cur) {
      path.push(cur.v);
      if (t === cur.v) { found = true; break; }
      cur = t < cur.v ? cur.l : cur.r;
    }
    const linear = nums.indexOf(t) >= 0 ? nums.indexOf(t) + 1 : nums.length;
    return {
      err: "",
      out: {
        path: path.join(" → "),
        found,
        bstComp: path.length,
        linearComp: linear,
      },
    };
  }, [keys, ts]);

  return (
    <div>
      <Row>
        <label className="mm-field flex-1">
          <span className="mm-field-l">insert keys (in order)</span>
          <input
            className="input-viz w-full"
            value={keys}
            onChange={(e) => setKeys(e.target.value)}
            aria-label="insert keys"
          />
        </label>
      </Row>
      <Row>
        <NumField label="target key" value={ts} onChange={setTs} width="w-24" />
      </Row>
      <Err msg={err} />
      {!err && out ? (
        <>
          <Row>
            <Out label="search path" value={out.path} />
          </Row>
          <Row>
            <Out
              label="result"
              value={out.found ? "found" : "not found (hit NULL)"}
              tone={out.found ? "ok" : "warn"}
            />
            <Out label="BST comparisons" value={String(out.bstComp)} />
            <Out label="linear search" value={`${out.linearComp} comparisons`} />
          </Row>
          <p className="mm-calc-hint">
            Keys smaller than a node go left, larger go right (the lecture
            inserts 63 below 59 this way).
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 10. balanceFactor · BF = hL − hR plus the rotation case             */
/* ------------------------------------------------------------------ */

const INSERT_PATHS = ["left-left", "left-right", "right-right", "right-left"] as const;

function BalanceFactor() {
  const [hLs, setHLs] = useState("3");
  const [hRs, setHRs] = useState("1");
  const [path, setPath] = useState<string>("left-left");
  const hL = intOr(hLs), hR = intOr(hRs);
  const err =
    hL === null || hR === null
      ? "Enter whole-number heights."
      : hL > 12 || hR > 12
        ? "Heights must be 12 or below."
        : "";

  if (err) {
    return (
      <div>
        <Row>
          <NumField label="left height" value={hLs} onChange={setHLs} width="w-20" />
          <NumField label="right height" value={hRs} onChange={setHRs} width="w-20" />
        </Row>
        <Err msg={err} />
      </div>
    );
  }

  const bf = hL! - hR!;
  const balanced = Math.abs(bf) <= 1;
  let verdict = "";
  let fix = "";
  if (balanced) {
    verdict = `BF = ${bf} → balanced, no rotation needed`;
  } else {
    const heavy = bf > 0 ? "left" : "right";
    verdict = `BF = ${bf} → ${heavy}-heavy, tree is NOT an AVL tree`;
    if (path === "left-left") fix = "LL case: single RIGHT rotation";
    else if (path === "left-right") fix = "LR case: LEFT rotation on the child, then RIGHT on the node";
    else if (path === "right-right") fix = "RR case: single LEFT rotation";
    else fix = "RL case: RIGHT rotation on the child, then LEFT on the node";
    if ((bf > 0 && path.startsWith("right")) || (bf < 0 && path.startsWith("left")))
      fix = "That insert path does not match the imbalance side; check the heights.";
  }

  return (
    <div>
      <Row>
        <NumField label="left height" value={hLs} onChange={setHLs} width="w-20" />
        <NumField label="right height" value={hRs} onChange={setHRs} width="w-20" />
      </Row>
      <Row>
        <label className="mm-field">
          <span className="mm-field-l">new node inserted into</span>
          <select
            className="input-viz w-40"
            value={path}
            onChange={(e) => setPath(e.target.value)}
            aria-label="insert path"
          >
            {INSERT_PATHS.map((p) => (
              <option key={p} value={p}>
                {p} subtree
              </option>
            ))}
          </select>
        </label>
      </Row>
      <Row>
        <Out label="BF = hL − hR" value={String(bf)} />
        <Out label="verdict" value={verdict} tone={balanced ? "ok" : "warn"} />
      </Row>
      {!balanced && fix ? (
        <Row>
          <Out label="fix" value={fix} tone="ok" />
        </Row>
      ) : null}
      <p className="mm-calc-hint">
        AVL rule: every node needs BF of −1, 0 or +1. The lecture slides
        also describe single rotations as "nodes move left/right".
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 11. heapIndex · array formulas for a binary heap                    */
/* ------------------------------------------------------------------ */

function HeapIndex() {
  const [ns, setNs] = useState("9");
  const [is, setIs] = useState("3");
  const n = intOr(ns), i = intOr(is);
  const err =
    n === null || i === null
      ? "Enter whole numbers."
      : n < 1 || n > 1000
        ? "Heap size must be 1 to 1000."
        : i >= n
          ? `Index ${i} is outside an array of ${n} elements.`
          : "";
  const j = err ? 0 : i!;
  const size = err ? 0 : n!;
  const left = 2 * j + 1;
  const right = 2 * j + 2;
  const parent = j === 0 ? null : Math.floor((j - 1) / 2);
  const isLeaf = left >= size;
  return (
    <div>
      <Row>
        <NumField label="heap size n" value={ns} onChange={setNs} width="w-20" />
        <NumField label="index i (0-based)" value={is} onChange={setIs} width="w-20" />
      </Row>
      <Err msg={err} />
      {!err ? (
        <>
          <Row>
            <Out label="parent" value={parent === null ? "none (root)" : String(parent)} />
            <Out label="left child" value={left < size ? String(left) : "none (leaf zone)"} />
            <Out label="right child" value={right < size ? String(right) : "none (leaf zone)"} />
          </Row>
          <Row>
            <Out label="this node is" value={isLeaf ? "a leaf" : "internal (a parent)"} tone={isLeaf ? "warn" : "ok"} />
            <Out label="last parent index" value={String(Math.floor(size / 2) - 1)} />
          </Row>
          <p className="mm-calc-hint">
            Children of i sit at 2i+1 and 2i+2 (lecture array 80, 18, 40,
            13, 5, 25, 1, 2, 9). Build-heap starts at the last parent and
            works up to the root.
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 12. sortOps · comparison counts for n² vs n log n sorts             */
/* ------------------------------------------------------------------ */

function SortOps() {
  const [ns, setNs] = useState("100");
  const n = intOr(ns);
  const err =
    n === null ? "Enter a whole number." : n < 2 || n > 1e6 ? "Use 2 to 10^6." : "";
  const v = err ? 0 : n!;
  const comps = (v * (v - 1)) / 2;
  const nlogn = v * Math.log2(v);
  return (
    <div>
      <Row>
        <NumField label="items n" value={ns} onChange={setNs} width="w-28" />
      </Row>
      <Err msg={err} />
      {!err ? (
        <>
          <Row>
            <Out label="worst comparisons (n(n−1)/2)" value={fmt(comps)} />
            <Out label="bubble worst swaps" value={fmt(comps)} />
          </Row>
          <Row>
            <Out label="selection swaps" value={fmt(v - 1)} />
            <Out label="n log2 n (merge/quick/heap)" value={fmt(Math.round(nlogn))} tone="ok" />
          </Row>
          <Row>
            <Out
              label="n log n advantage"
              value={`${fmt(Math.round(comps / nlogn))}× fewer comparisons`}
              tone="ok"
            />
          </Row>
          <p className="mm-calc-hint">
            The lecture sums 5+4+3+2+1 for 6 elements: N(N+1)/2 in that
            counting style, N(N−1)/2 for pairs compared.
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 13. hashMod · division method with synonym check                    */
/* ------------------------------------------------------------------ */

function HashMod() {
  const [ms, setMs] = useState("47");
  const [ks, setKs] = useState("1234 5280 42125 42250");
  const { err, rows, collisions, prime } = (() => {
    const m = intOr(ms);
    if (m === null) return { err: "Enter a whole table size.", rows: [], collisions: 0, prime: false };
    if (m < 2 || m > 9999) return { err: "Table size must be 2 to 9999.", rows: [], collisions: 0, prime: false };
    const parts = ks.trim().split(/[\s,]+/).filter(Boolean);
    if (!parts.length) return { err: "Enter at least one key.", rows: [], collisions: 0, prime: false };
    if (parts.length > 24) return { err: "Use at most 24 keys.", rows: [], collisions: 0, prime: false };
    const seen = new Map<number, number>();
    const rows: { key: string; idx: number; clash: boolean }[] = [];
    let collisions = 0;
    for (const p of parts) {
      const v = intOr(p);
      if (v === null) return { err: `"${p}" is not a whole number.`, rows: [], collisions: 0, prime: false };
      const idx = v % m;
      const prev = seen.get(idx) ?? 0;
      seen.set(idx, prev + 1);
      if (prev === 1) collisions += 2;
      else if (prev > 1) collisions += 1;
      rows.push({ key: p, idx, clash: prev > 0 });
    }
    return { err: "", rows, collisions, prime: isPrime(m) };
  })();

  return (
    <div>
      <Row>
        <NumField label="table size m" value={ms} onChange={setMs} width="w-20" />
      </Row>
      <Row>
        <label className="mm-field flex-1">
          <span className="mm-field-l">keys (space or comma separated)</span>
          <input
            className="input-viz w-full"
            value={ks}
            onChange={(e) => setKs(e.target.value)}
            aria-label="keys"
          />
        </label>
      </Row>
      <Err msg={err} />
      {!err && rows.length ? (
        <>
          <div className="mm-mini-table">
            <div className="mm-mt-head">
              <span>key</span>
              <span>key % m</span>
              <span>status</span>
            </div>
            {rows.map((r, i) => (
              <div key={i} className={`mm-mt-row${r.clash ? " is-bad" : ""}`}>
                <span className="font-mono">{r.key}</span>
                <span className="font-mono">{r.idx}</span>
                <span>{r.clash ? "collision (synonym)" : "free slot"}</span>
              </div>
            ))}
          </div>
          <Row>
            <Out
              label="collisions"
              value={collisions ? `${collisions} synonym key${collisions > 1 ? "s" : ""}` : "none"}
              tone={collisions ? "warn" : "ok"}
            />
            <Out label="table size m" value={`${ms} (${prime ? "prime" : "not prime"})`} />
          </Row>
          <p className="mm-calc-hint">
            Division-remainder method: Arrayindex = key % arraySize. The
            course hashes SSAN digits mod 47 and staff numbers mod 701;
            prime sizes spread keys better.
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 14. graphStats · complete-graph counts and degree sums              */
/* ------------------------------------------------------------------ */

function GraphStats() {
  const [ns, setNs] = useState("5");
  const [ins, setIns] = useState("3");
  const [outs, setOuts] = useState("2");
  const n = intOr(ns);
  const inD = intOr(ins), outD = intOr(outs);
  const err =
    n === null
      ? "Enter a whole number of vertices."
      : n < 1 || n > 500
        ? "Use 1 to 500 vertices."
        : "";
  const errDeg =
    inD === null || outD === null
      ? "Enter whole-number degrees."
      : inD + outD > 1000
        ? "Keep the total degree at 1000 or below."
        : "";

  let trees = "";
  if (!err && n! >= 2) {
    if (n! <= 10) {
      trees = BigInt(n!) ** BigInt(n! - 2) < BigInt(10) ** BigInt(15)
        ? (BigInt(n!) ** BigInt(n! - 2)).toString()
        : `≈ 10^${Math.round((n! - 2) * Math.log10(n!))}`;
    } else {
      trees = `≈ 10^${Math.round((n! - 2) * Math.log10(n!))}`;
    }
  }

  return (
    <div>
      <Row>
        <NumField label="vertices n" value={ns} onChange={setNs} width="w-20" />
      </Row>
      <Err msg={err || errDeg} />
      {!err ? (
        <>
          <Row>
            <Out label="complete graph edges n(n−1)/2" value={fmt((n! * (n! - 1)) / 2)} />
            <Out label="degree of each node" value={n! > 1 ? String(n! - 1) : "0"} />
          </Row>
          <Row>
            <Out label="max spanning trees n^(n−2)" value={n! >= 2 ? trees : "1 (single node)"} />
            <Out label="directed arcs (complete)" value={fmt(n! * (n! - 1))} />
          </Row>
        </>
      ) : null}
      {!errDeg && inD !== null && outD !== null ? (
        <Row>
          <Out label="degree = in + out" value={`${inD} + ${outD} = ${inD + outD}`} tone="ok" />
        </Row>
      ) : null}
      <p className="mm-calc-hint">
        A complete graph needs #nodes − 1 edges per node; Cayley's count
        n^(n−2) gives 3 spanning trees for n = 3, exactly as the lecture
        shows.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 15. dllSize · singly vs doubly linked list bytes                    */
/* ------------------------------------------------------------------ */

function DllSize() {
  const [ns, setNs] = useState("100");
  const [ds, setDs] = useState("2");
  const [ps, setPs] = useState("4");
  const n = intOr(ns), d = intOr(ds), p = intOr(ps);
  const err =
    n === null || d === null || p === null
      ? "Enter whole numbers."
      : n < 1 || n > 100000
        ? "Nodes must be 1 to 100000."
        : d < 1 || d > 64
          ? "Data bytes must be 1 to 64."
          : p !== 4 && p !== 8
            ? "Pointer size is 4 (32-bit) or 8 (64-bit)."
            : "";
  const v = err ? 0 : n!;
  const dd = err ? 0 : d!;
  const pp = err ? 0 : p!;
  return (
    <div>
      <Row>
        <NumField label="nodes" value={ns} onChange={setNs} width="w-20" />
        <NumField label="data bytes" value={ds} onChange={setDs} width="w-16" />
        <NumField label="pointer bytes" value={ps} onChange={setPs} width="w-16" />
      </Row>
      <Err msg={err} />
      {!err ? (
        <>
          <Row>
            <Out label="singly: n × (data + 1 ptr)" value={`${fmt(v * (dd + pp))} B`} />
            <Out label="doubly: n × (data + 2 ptr)" value={`${fmt(v * (dd + 2 * pp))} B`} />
          </Row>
          <Row>
            <Out label="DLL extra memory" value={`${fmt(v * pp)} B (${Math.round((pp / (dd + pp)) * 100)}% more per node)`} tone="warn" />
          </Row>
          <p className="mm-calc-hint">
            The price of the prev pointer: one extra pointer per node buys
            backwards traversal and cheaper deletion.
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dispatcher                                                          */
/* ------------------------------------------------------------------ */

const CALCULATORS: Record<CalculatorKind, () => ReactNode> = {
  structSize: StructSize,
  growth: Growth,
  postfixEval: PostfixEval,
  decToBin: DecToBin,
  queueIndex: QueueIndex,
  llHop: LlHop,
  treeCapacity: TreeCapacity,
  logCompare: LogCompare,
  bstSearch: BstSearch,
  balanceFactor: BalanceFactor,
  heapIndex: HeapIndex,
  sortOps: SortOps,
  hashMod: HashMod,
  graphStats: GraphStats,
  dllSize: DllSize,
};

export function MindCalculator({
  kind,
  hint,
}: {
  kind: CalculatorKind;
  hint?: string;
}) {
  const Comp = CALCULATORS[kind];
  if (!Comp) return null;
  return (
    <div className="mm-calc">
      <Comp />
      {hint ? <p className="mm-calc-hint is-user">{hint}</p> : null}
    </div>
  );
}
