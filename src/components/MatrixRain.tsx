"use client";

import { useEffect, useRef } from "react";

/**
 * Binary rain behind the page.
 *
 * Deliberately restrained: low opacity, ~24fps, and a trail drawn by painting
 * the background back over the canvas at low alpha rather than by keeping a
 * history. It is decoration, so it switches itself off for anyone who prefers
 * reduced motion and pauses whenever the tab is hidden.
 */
export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const FONT_SIZE = 15;
    const FRAME_MS = 1000 / 24;

    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    let raf = 0;
    let last = 0;
    let running = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${FONT_SIZE}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textBaseline = "top";

      columns = Math.ceil(width / FONT_SIZE);
      drops = Array.from({ length: columns }, () =>
        Math.floor((Math.random() * -height) / FONT_SIZE),
      );
      // Per-column speed keeps the field from marching in lockstep.
      speeds = Array.from({ length: columns }, () => 0.35 + Math.random() * 0.75);
      ctx.clearRect(0, 0, width, height);
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!running || now - last < FRAME_MS) return;
      last = now;

      // Fade the previous frame instead of clearing it -- this is the trail.
      ctx.fillStyle = "rgba(7, 10, 14, 0.09)";
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < columns; i += 1) {
        const char = Math.random() > 0.5 ? "1" : "0";
        const x = i * FONT_SIZE;
        const y = drops[i] * FONT_SIZE;

        if (y > 0 && y < height) {
          // The leading glyph is brighter, the tail is dim.
          ctx.fillStyle =
            Math.random() > 0.97
              ? "rgba(140, 255, 200, 0.55)"
              : "rgba(45, 224, 138, 0.3)";
          ctx.fillText(char, x, y);
        }

        drops[i] += speeds[i];
        if (y > height && Math.random() > 0.982) {
          drops[i] = Math.floor((Math.random() * -height) / FONT_SIZE / 2);
        }
      }
    };

    const onVisibility = () => {
      running = !document.hidden;
    };

    const onReducedChange = () => {
      if (reduced.matches) {
        cancelAnimationFrame(raf);
        ctx.clearRect(0, 0, width, height);
      }
    };

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 160);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", onReducedChange);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", onReducedChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 h-full w-full opacity-[0.42]"
    />
  );
}
