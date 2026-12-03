"use client";

/**
 * CodeSteps · C snippets with a synced line highlight.
 *
 * Each step pins one code line + a one-line note. Play / pause / step /
 * reset / speed controls walk the steps; the active line scrolls into
 * view and lights up, so the code "executes" in sync with the
 * explanation. Tapping a line jumps to its first step.
 *
 * Highlighting is a tiny authored C tokenizer (keywords, preprocessor,
 * strings, chars, numbers, comments, function calls) reusing the site's
 * tok-* classes · no runtime syntax-highlighter dependency.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import type { MindMapCode } from "@/content/types";
import { usePlaybackSpeed } from "@/components/viz/step-player";

/* ------------------------------------------------------------------ */
/* Minimal C tokenizer                                                 */
/* ------------------------------------------------------------------ */

const KEYWORDS = new Set([
  "auto", "break", "case", "char", "const", "continue", "default", "do",
  "double", "else", "enum", "extern", "float", "for", "goto", "if", "int",
  "long", "register", "return", "short", "signed", "sizeof", "static",
  "struct", "switch", "typedef", "union", "unsigned", "void", "volatile",
  "while", "NULL",
]);

const PREPROC = /^\s*#\s*\w+/;

interface Tok {
  text: string;
  cls?: string;
}

function tokenizeLine(line: string): Tok[] {
  const toks: Tok[] = [];
  let i = 0;
  const n = line.length;

  // preprocessor directive: whole line as one token
  const pp = PREPROC.exec(line);
  if (pp) {
    return [{ text: line, cls: "tok-kw" }];
  }

  while (i < n) {
    const rest = line.slice(i);

    // line comment
    const lc = rest.indexOf("//");
    if (lc === 0) {
      toks.push({ text: rest, cls: "tok-cm" });
      break;
    }
    // block comment start
    if (rest.startsWith("/*")) {
      const end = rest.indexOf("*/", 2);
      if (end === -1) {
        toks.push({ text: rest, cls: "tok-cm" });
        i = n;
        break;
      }
      toks.push({ text: rest.slice(0, end + 2), cls: "tok-cm" });
      i += end + 2;
      continue;
    }
    const ch = rest[0];

    // string
    if (ch === '"') {
      const m = /^"(?:[^"\\]|\\.)*"?/.exec(rest);
      toks.push({ text: m![0], cls: "tok-str" });
      i += m![0].length;
      continue;
    }
    // char
    if (ch === "'") {
      const m = /^'(?:[^'\\]|\\.)'?/.exec(rest);
      toks.push({ text: m![0], cls: "tok-str" });
      i += m![0].length;
      continue;
    }
    // number
    if (/[0-9]/.test(ch)) {
      const m = /^[0-9][0-9xXa-fA-F.]*/.exec(rest)!;
      toks.push({ text: m[0], cls: "tok-num" });
      i += m[0].length;
      continue;
    }
    // identifier
    if (/[A-Za-z_]/.test(ch)) {
      const m = /^[A-Za-z_]\w*/.exec(rest)!;
      const word = m[0];
      const after = rest.slice(word.length);
      const isCall = /^\s*\(/.test(after);
      toks.push({
        text: word,
        cls: KEYWORDS.has(word)
          ? "tok-kw"
          : isCall
            ? "tok-fn"
            : undefined,
      });
      i += word.length;
      continue;
    }
    // any other symbol
    const m = /^[^A-Za-z0-9_"'\/]+/.exec(rest);
    if (m) {
      toks.push({ text: m[0] });
      i += m[0].length;
      continue;
    }
    toks.push({ text: ch });
    i += 1;
  }
  return toks;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function CodeSteps({ code }: { code: MindMapCode }) {
  const steps = code.steps ?? [];
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = usePlaybackSpeed();
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const noteRef = useRef<HTMLDivElement | null>(null);

  const activeLine = steps.length ? steps[Math.min(idx, steps.length - 1)].line : null;

  /* auto-play */
  useEffect(() => {
    if (!playing || !steps.length) return;
    const id = window.setInterval(() => {
      setIdx((i) => {
        if (i >= steps.length - 1) {
          setPlaying(false);
          return i;
        }
        return i + 1;
      });
    }, 1500 / speed);
    return () => window.clearInterval(id);
  }, [playing, steps.length, speed]);

  /* keep the active line visible */
  useEffect(() => {
    if (activeLine == null) return;
    lineRefs.current[activeLine - 1]?.scrollIntoView({
      block: "nearest",
    });
    noteRef.current?.scrollIntoView({ block: "nearest" });
  }, [activeLine]);

  const lineToks = useMemo(
    () => code.lines.map((l) => tokenizeLine(l)),
    [code.lines]
  );

  const go = (d: number) => {
    setPlaying(false);
    setIdx((i) => Math.min(steps.length - 1, Math.max(0, i + d)));
  };

  const reset = () => {
    setPlaying(false);
    setIdx(0);
  };

  const currentNote = steps.length ? steps[Math.min(idx, steps.length - 1)].note : null;

  return (
    <div className="mm-code">
      <div className="mm-code-head">
        {code.file ? (
          <span className="mm-code-file">
            {code.file}
          </span>
        ) : null}
        <span className="mm-code-title">{code.title ?? "C snippet"}</span>
      </div>

      <div className="mm-code-body">
        <div
          ref={noteRef}
          className={`mm-code-note${steps.length ? "" : " is-static"}`}
          aria-live="polite"
        >
          {steps.length ? (
            <>
              <span className="mm-step-n">
                {idx + 1}/{steps.length}
              </span>
              <span>{currentNote}</span>
            </>
          ) : (
            <span>{code.title ? "Reference listing." : "C snippet."}</span>
          )}
        </div>

        <pre className="mm-pre">
          <code>
            {lineToks.map((toks, li) => {
              const lineNo = li + 1;
              const isActive = lineNo === activeLine;
              const hasStep = steps.some((s) => s.line === lineNo);
              return (
                <div
                  key={li}
                  ref={(el) => {
                    lineRefs.current[li] = el;
                  }}
                  className={`mm-line${isActive ? " is-active" : ""}${
                    hasStep ? " has-step" : ""
                  }`}
                  onClick={() => {
                    if (!steps.length) return;
                    const si = steps.findIndex((s) => s.line === lineNo);
                    if (si >= 0) {
                      setPlaying(false);
                      setIdx(si);
                    }
                  }}
                  role={steps.length && hasStep ? "button" : undefined}
                  tabIndex={steps.length && hasStep ? 0 : undefined}
                  onKeyDown={
                    steps.length && hasStep
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            const si = steps.findIndex((s) => s.line === lineNo);
                            if (si >= 0) {
                              setPlaying(false);
                              setIdx(si);
                            }
                          }
                        }
                      : undefined
                  }
                  aria-label={`Line ${lineNo}`}
                >
                  <span className="mm-lineno">{lineNo}</span>
                  <span className="mm-linetext">
                    {toks.length ? (
                      toks.map((t, ti) =>
                        t.cls ? (
                          <span key={ti} className={t.cls}>
                            {t.text}
                          </span>
                        ) : (
                          <span key={ti}>{t.text}</span>
                        )
                      )
                    ) : (
                      <span> </span>
                    )}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>

        {steps.length ? (
          <div className="mm-code-ctrl">
            <button
              type="button"
              className="mm-ctrl-btn"
              onClick={reset}
              aria-label="Reset"
              title="Reset"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              className="mm-ctrl-btn"
              onClick={() => go(-1)}
              disabled={idx === 0}
              aria-label="Step back"
              title="Step back"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              className="mm-ctrl-btn is-main"
              onClick={() => {
                if (idx >= steps.length - 1) setIdx(0);
                setPlaying((p) => !p);
              }}
              aria-label={playing ? "Pause" : "Play"}
              title={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" aria-hidden />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden />
              )}
            </button>
            <button
              type="button"
              className="mm-ctrl-btn"
              onClick={() => go(1)}
              disabled={idx >= steps.length - 1}
              aria-label="Step forward"
              title="Step forward"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            </button>
            <span className="mm-speed">
              {[0.5, 1, 2].map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`chip${Math.abs(speed - s) < 0.01 ? " is-on" : ""}`}
                  onClick={() => setSpeed(s)}
                  aria-pressed={Math.abs(speed - s) < 0.01}
                >
                  {s}x
                </button>
              ))}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
