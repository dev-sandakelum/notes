"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { MindMapSpecNode } from "@/content/types";
import { PlayerSkeleton } from "@/components/loading/skeletons";

/**
 * Route-level code splitting: the whole mind map engine (SVG canvas,
 * panel, calculators, code player) lives in its own lazy chunk and only
 * mounts when scrolled near the viewport, like the viz players.
 */
const MindMapEngine = dynamic(
  () => import("./mindmap-view").then((m) => m.MindMapView),
  { ssr: false }
);

export function LazyMindMap({
  root,
  alt,
  hint,
}: {
  root: MindMapSpecNode;
  alt: string;
  hint?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "260px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative min-h-[440px]">
      {visible ? (
        <MindMapEngine root={root} alt={alt} hint={hint} />
      ) : (
        <PlayerSkeleton />
      )}
    </div>
  );
}
