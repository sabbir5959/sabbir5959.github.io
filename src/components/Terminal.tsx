"use client";

import { useEffect, useRef, useState } from "react";
import { terminalLines } from "@/data/profile";

const TYPE_MS = 45;
const DELETE_MS = 22;
const HOLD_MS = 1600;
const GAP_MS = 320;

type Phase = "typing" | "deleting";

/**
 * A single live prompt: types a command, holds, wipes it, moves to the next.
 * No output is ever printed -- it reads as someone working, not as a log.
 */
export default function Terminal() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) setText(terminalLines[0]);
  }, []);

  useEffect(() => {
    if (reduced.current) return;
    const target = terminalLines[index];

    if (phase === "typing") {
      const delay = text.length < target.length ? TYPE_MS : HOLD_MS;
      const t = window.setTimeout(() => {
        if (text.length < target.length) setText(target.slice(0, text.length + 1));
        else setPhase("deleting");
      }, delay);
      return () => window.clearTimeout(t);
    }

    const delay = text.length > 0 ? DELETE_MS : GAP_MS;
    const t = window.setTimeout(() => {
      if (text.length > 0) {
        setText(text.slice(0, -1));
      } else {
        setIndex((value) => (value + 1) % terminalLines.length);
        setPhase("typing");
      }
    }, delay);
    return () => window.clearTimeout(t);
  }, [text, phase, index]);

  return (
    <div className="card relative overflow-hidden font-mono shadow-2xl shadow-black/40">
      <div className="scanlines pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5 text-[11px]">
        <span className="h-2.5 w-2.5 rounded-full bg-[#dc3c3d]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#fbb315]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#0aac23]/70" />
        <span className="ml-2 text-faint">root@soc-node-01</span>
        <span className="ml-auto flex items-center gap-1.5 text-faint">
          <span className="blink inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          live
        </span>
      </div>

      <div className="relative flex items-center gap-2 px-4 py-4 text-[13px] sm:text-sm">
        <span className="select-none text-accent">$</span>
        <span className="truncate text-text">
          {text}
          <span className="caret ml-[2px] inline-block h-[1.05em] w-[8px] translate-y-[2px] bg-accent align-middle" />
        </span>
      </div>
    </div>
  );
}
