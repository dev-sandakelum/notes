"use client";

/**
 * MindMapPanel · the node details panel.
 *
 * Desktop (≥768px): a right-hand sheet that slides over the map.
 * Mobile: a vaul bottom sheet with snap points, so it can be peeked,
 * half-opened or expanded to near-full height with a drag.
 *
 * All sections are optional and data-driven; only what a node's panel
 * spec defines is rendered (notes, points, visualisation, calculator,
 * code with synced highlight, complexity table, examples, mistakes,
 * mini quiz).
 */

import { useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  AlertTriangle,
  BookOpenCheck,
  Calculator,
  Code2,
  FlaskConical,
  Gauge,
  ListChecks,
  ScrollText,
  X,
} from "lucide-react";
import type { LayoutNode } from "./layout";
import { CodeSteps } from "./code-steps";
import { MindCalculator } from "./calculators";
import { LazyViz } from "@/components/viz/lazy";

const LEVEL_LABELS = ["Chapter", "Topic", "Subtopic", "Point"];

/* ------------------------------------------------------------------ */
/* Mini quiz                                                           */
/* ------------------------------------------------------------------ */

function PanelQuiz({
  questions,
}: {
  questions: NonNullable<LayoutNode["panel"]>["quiz"];
}) {
  const [picked, setPicked] = useState<(number | null)[]>(
    () => questions?.map(() => null) ?? []
  );
  if (!questions?.length) return null;
  const answered = picked.filter((p) => p !== null).length;
  const correct = questions.reduce(
    (s, q, i) => s + (picked[i] === q.answer ? 1 : 0),
    0
  );

  return (
    <section className="mm-sec" aria-label="Quick check">
      <h4 className="mm-sec-h">
        <BookOpenCheck className="h-3.5 w-3.5" aria-hidden /> Quick check
      </h4>
      {questions.map((q, qi) => {
        const sel = picked[qi];
        return (
          <div key={qi} className="mm-quiz-q">
            <p className="mm-quiz-p">
              <span className="mm-quiz-n">{qi + 1}.</span> {q.q}
            </p>
            <div className="mm-quiz-opts">
              {q.options.map((opt, oi) => {
                let cls = "mm-opt";
                if (sel !== null) {
                  if (oi === q.answer) cls += " is-right";
                  else if (oi === sel) cls += " is-wrong";
                  else cls += " is-muted";
                }
                return (
                  <button
                    key={oi}
                    type="button"
                    className={cls}
                    disabled={sel !== null}
                    onClick={() =>
                      setPicked((prev) =>
                        prev.map((p, i) => (i === qi ? oi : p))
                      )
                    }
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {sel !== null ? (
              <p className={`mm-quiz-why${sel === q.answer ? " ok" : ""}`}>
                {sel === q.answer ? "Correct. " : "Not quite. "}
                {q.why}
              </p>
            ) : null}
          </div>
        );
      })}
      <div className="flex items-center justify-between gap-2 pt-1">
        <span className="font-mono text-[11px] text-ink-muted" aria-live="polite">
          {answered === questions.length
            ? `Score ${correct}/${questions.length}`
            : `${answered}/${questions.length} answered`}
        </span>
        <button
          type="button"
          className="mm-mini-btn"
          onClick={() => setPicked(questions.map(() => null))}
        >
          Reset
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Panel content                                                       */
/* ------------------------------------------------------------------ */

export function PanelContent({ node }: { node: LayoutNode }) {
  const p = node.panel;

  if (!p) {
    return (
      <p className="mm-note">
        No extra notes for this node. Open the coloured topic nodes for
        visualisations, code and quizzes.
      </p>
    );
  }

  return (
    <div className="mm-panel-body">
      {p.note ? (
        <p className="mm-note" dangerouslySetInnerHTML={{ __html: p.note }} />
      ) : null}

      {p.points?.length ? (
        <section className="mm-sec" aria-label="Key points">
          <h4 className="mm-sec-h">
            <ListChecks className="h-3.5 w-3.5" aria-hidden /> Key points
          </h4>
          <ul className="mm-points">
            {p.points.map((pt, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: pt }} />
            ))}
          </ul>
        </section>
      ) : null}

      {p.viz ? (
        <section className="mm-sec" aria-label="Visualisation">
          <h4 className="mm-sec-h">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden /> Try it live
          </h4>
          <LazyViz kind={p.viz.kind} caption={p.viz.caption} />
        </section>
      ) : null}

      {p.calc ? (
        <section className="mm-sec" aria-label="Calculator">
          <h4 className="mm-sec-h">
            <Calculator className="h-3.5 w-3.5" aria-hidden /> Calculate it
          </h4>
          <MindCalculator kind={p.calc.kind} hint={p.calc.hint} />
        </section>
      ) : null}

      {p.code ? (
        <section className="mm-sec" aria-label="Code">
          <h4 className="mm-sec-h">
            <Code2 className="h-3.5 w-3.5" aria-hidden /> Code
          </h4>
          <CodeSteps code={p.code} />
        </section>
      ) : null}

      {p.complexity ? (
        <section className="mm-sec" aria-label="Complexity">
          <h4 className="mm-sec-h">
            <Gauge className="h-3.5 w-3.5" aria-hidden />{" "}
            {p.complexity.caption ?? "Complexity"}
          </h4>
          <div className="mm-table-wrap">
            <table className="mm-table">
              <thead>
                <tr>
                  {p.complexity.head.map((h, i) => (
                    <th key={i} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.complexity.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className={ci === 0 ? "row-h" : undefined}
                        dangerouslySetInnerHTML={{ __html: cell }}
                      />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {p.examples?.length ? (
        <section className="mm-sec" aria-label="Worked examples">
          <h4 className="mm-sec-h">
            <ScrollText className="h-3.5 w-3.5" aria-hidden /> Examples
          </h4>
          <ul className="mm-examples">
            {p.examples.map((ex, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: ex }} />
            ))}
          </ul>
        </section>
      ) : null}

      {p.mistakes?.length ? (
        <section className="mm-sec" aria-label="Common mistakes">
          <h4 className="mm-sec-h mm-sec-h-warn">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden /> Common
            mistakes
          </h4>
          <ul className="mm-mistakes">
            {p.mistakes.map((m, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: m }} />
            ))}
          </ul>
        </section>
      ) : null}

      {p.quiz?.length ? <PanelQuiz key={node.id} questions={p.quiz} /> : null}

      {p.code?.credit ? (
        <p
          className="mm-credit"
          dangerouslySetInnerHTML={{ __html: p.code.credit }}
        />
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Panel shell (desktop sheet + mobile drawer)                         */
/* ------------------------------------------------------------------ */

function PanelHeaderInner({
  node,
  onClose,
}: {
  node: LayoutNode;
  onClose: () => void;
}) {
  return (
    <>
      <div className="mm-panel-head">
        <div className="min-w-0">
          <span className="mm-chip">
            {LEVEL_LABELS[Math.min(node.level, 3)]}
            {node.level > 3 ? ` L${node.level}` : ""}
          </span>
          <h3
            className="mm-panel-title"
            dangerouslySetInnerHTML={{ __html: node.label }}
          />
        </div>
        <button
          type="button"
          className="mm-close"
          onClick={onClose}
          aria-label="Close panel"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <div className="mm-panel-scroll">
        <PanelContent node={node} />
      </div>
    </>
  );
}

export function MindMapPanel({
  node,
  open,
  onClose,
  mobile,
}: {
  node: LayoutNode | null;
  open: boolean;
  onClose: () => void;
  mobile: boolean;
}) {
  if (mobile) {
    return (
      <Drawer
        open={open}
        onOpenChange={(o) => {
          if (!o) onClose();
        }}
      >
        {node ? (
          <DrawerContent className="mm-drawer-content">
            <DrawerTitle className="sr-only">
              {node.label.replace(/<[^>]*>/g, "")}
            </DrawerTitle>
            <PanelHeaderInner node={node} onClose={onClose} />
          </DrawerContent>
        ) : null}
      </Drawer>
    );
  }

  return (
    <div
      className={`mm-sheet${open ? " is-open" : ""}`}
      role="dialog"
      aria-label={
        node ? `Details: ${node.label.replace(/<[^>]*>/g, "")}` : "Details"
      }
      aria-hidden={!open}
    >
      {node ? <PanelHeaderInner node={node} onClose={onClose} /> : null}
    </div>
  );
}
