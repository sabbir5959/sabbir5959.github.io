"use client";

import { useEffect, useState } from "react";
import { alertFeed, severityMeta } from "@/data/socDemo";

const VISIBLE = 6;
const ROTATE_MS = 3600;

/**
 * A rotating window over the sample alerts: the newest row appears at the top
 * and the oldest drops off. Rows that stay on screen keep their key, so only
 * the new one animates -- no exit animation, so the list never leaves a gap.
 */
export default function AlertFeed() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setOffset((value) => (value - 1 + alertFeed.length) % alertFeed.length),
      ROTATE_MS,
    );
    return () => window.clearInterval(timer);
  }, []);

  const rows = Array.from({ length: VISIBLE }, (_, i) => {
    const index = (offset + i) % alertFeed.length;
    return { ...alertFeed[index], key: index };
  });

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-text">Live alert feed</span>
        <span className="flex items-center gap-2 font-mono text-[11px] text-faint">
          <span className="relative flex h-1.5 w-1.5">
            <span className="pulse-ring absolute inline-flex h-1.5 w-1.5 text-good" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-good" />
          </span>
          streaming
        </span>
      </div>

      <ul className="space-y-1.5">
        {rows.map((row) => {
          const meta = severityMeta[row.severity];
          return (
            <li
              key={row.key}
              className="feed-row flex items-start gap-3 rounded-lg border border-line bg-surface-2/60 px-3 py-2.5"
            >
              <span
                aria-hidden
                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] font-mono text-[9px] font-bold text-on-accent"
                style={{ background: meta.color }}
              >
                {meta.glyph}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] text-text">{row.title}</p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 font-mono text-[10.5px] text-faint">
                  <span>{row.time}</span>
                  <span aria-hidden>·</span>
                  <span>rule {row.rule}</span>
                  <span aria-hidden>·</span>
                  <span>{row.agent}</span>
                </p>
              </div>
              <span
                className="shrink-0 font-mono text-[10px] uppercase tracking-wider"
                style={{ color: meta.color }}
              >
                {meta.label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
