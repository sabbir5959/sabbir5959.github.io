"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, Flag, Trophy } from "lucide-react";
import type { Achievement } from "@/data/profile";
import TabCard from "./TabCard";

const ICONS = { CTF: Flag, Course: BookOpen } as const;
const iconFor = (kind: string) =>
  ICONS[kind as keyof typeof ICONS] ?? Trophy;

/** How far apart the cards sit, and how fast they shrink away. */
const STEP = 198;
const VISIBLE = 2;
const DRAG_THRESHOLD = 56;

export default function AchievementDeck({ items }: { items: Achievement[] }) {
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState(0);
  /* Rendering reads this, so it has to be state rather than the ref. */
  const [dragging, setDragging] = useState(false);
  const pointer = useRef<{ id: number; x: number } | null>(null);
  const moved = useRef(false);

  const go = useCallback(
    (next: number) => setActive(Math.min(Math.max(next, 0), items.length - 1)),
    [items.length],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") go(active - 1);
      if (event.key === "ArrowRight") go(active + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, go]);

  const onPointerDown = (event: React.PointerEvent) => {
    pointer.current = { id: event.pointerId, x: event.clientX };
    moved.current = false;
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent) => {
    if (!pointer.current || pointer.current.id !== event.pointerId) return;
    const delta = event.clientX - pointer.current.x;
    if (Math.abs(delta) > 6) moved.current = true;
    setDrag(delta);
  };

  const endDrag = () => {
    if (!pointer.current) return;
    if (drag <= -DRAG_THRESHOLD) go(active + 1);
    else if (drag >= DRAG_THRESHOLD) go(active - 1);
    pointer.current = null;
    setDragging(false);
    setDrag(0);
  };

  return (
    <div>
      {/* counter */}
      <div className="mb-6 flex justify-end">
        <p className="rounded-lg border border-line-strong bg-surface px-3.5 py-2 font-mono text-[11.5px] text-muted">
          <span aria-live="polite" className="text-text">
            {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <span className="text-faint"> · drag or click cards</span>
        </p>
      </div>

      {/* deck */}
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Achievements"
        className="relative h-[310px] touch-pan-y select-none sm:h-[290px]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
      >
        {items.map((item, i) => {
          const offset = i - active;
          const shifted = offset + drag / STEP;
          const distance = Math.abs(shifted);
          const hidden = Math.abs(offset) > VISIBLE;
          const Icon = iconFor(item.kind);

          return (
            <div
              key={item.title}
              aria-hidden={offset !== 0}
              className="absolute left-1/2 top-0 w-[min(88vw,430px)]"
              style={{
                transform:
                  `translateX(calc(-50% + ${shifted * STEP}px)) ` +
                  `scale(${Math.max(0.74, 1 - distance * 0.12)}) ` +
                  `rotate(${shifted * 2.4}deg)`,
                opacity: hidden ? 0 : Math.max(0, 1 - distance * 0.46),
                /* keeps the cards behind from competing for the eye */
                filter: distance > 0.05 ? `blur(${Math.min(distance * 1.6, 4)}px)` : "none",
                zIndex: 20 - Math.round(distance * 10),
                pointerEvents: hidden ? "none" : "auto",
                transition: dragging
                  ? "none"
                  : "transform 420ms cubic-bezier(0.22,1,0.36,1), opacity 420ms ease, filter 420ms ease",
              }}
            >
              <button
                type="button"
                tabIndex={offset === 0 ? -1 : 0}
                aria-label={
                  offset === 0 ? undefined : `Show ${item.title}`
                }
                onClick={() => {
                  if (!moved.current) go(i);
                }}
                className="block w-full cursor-pointer text-left"
              >
                <TabCard
                  label={item.date ? `${item.kind} · ${item.date}` : item.kind}
                  tone={item.result ? "green" : "cyan"}
                  bodyClassName={`p-6 ${
                    offset === 0
                      ? "border-accent/35 shadow-[0_18px_50px_-18px_rgba(45,224,138,0.35)]"
                      : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <Icon className="h-6 w-6 text-accent" strokeWidth={1.6} />
                    <span className="font-mono text-[11px] text-faint">
                      {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                    </span>
                  </div>

                  {item.result ? (
                    <p className="mt-5 font-mono text-[17px] font-semibold text-accent">
                      {item.result}
                    </p>
                  ) : null}

                  <h3
                    className={`text-[19px] font-semibold leading-snug text-text ${
                      item.result ? "mt-1.5" : "mt-5"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {item.org ? (
                    <p className="mt-2.5 font-mono text-[12px] leading-relaxed text-accent-2">
                      {item.org}
                    </p>
                  ) : null}
                </TabCard>
              </button>
            </div>
          );
        })}
      </div>

      {/* controls */}
      <div className="mt-7 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(active - 1)}
          disabled={active === 0}
          aria-label="Previous achievement"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-surface text-muted transition-colors hover:border-accent/45 hover:text-accent disabled:opacity-35 disabled:hover:border-line-strong disabled:hover:text-muted"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <ul className="flex items-center gap-2">
          {items.map((item, i) => (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to ${item.title}`}
                aria-current={i === active ? "true" : undefined}
                className={`block h-1.5 rounded-full transition-all ${
                  i === active
                    ? "w-7 bg-accent"
                    : "w-1.5 bg-line-strong hover:bg-muted"
                }`}
              />
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => go(active + 1)}
          disabled={active === items.length - 1}
          aria-label="Next achievement"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-surface text-muted transition-colors hover:border-accent/45 hover:text-accent disabled:opacity-35 disabled:hover:border-line-strong disabled:hover:text-muted"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
