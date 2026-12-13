"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; phase: number };
type Edge = { a: number; b: number; len: number };
type Pulse = { edge: number; t: number; speed: number; back: boolean; hue: 0 | 1 };
type Ring = { x: number; y: number; r: number; hue: 0 | 1 };

const GREEN = "45, 224, 138";
const CYAN = "34, 211, 238";

/**
 * Live telemetry field: a mesh of monitored hosts with signals travelling
 * between them, and a ping ring wherever a signal lands. It is the page's
 * subject matter -- a network under watch -- rather than a scrolling glyph
 * curtain, and it stays quiet enough to read over.
 *
 * Runs at 30fps, pauses with the tab, and does not run at all for anyone who
 * prefers reduced motion.
 */
export default function SignalField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const FRAME_MS = 1000 / 30;
    const CELL = 168;      // one node per cell, jittered inside it
    const LINK = 232;      // link nodes closer than this
    const MAX_PULSES = 26;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let pulses: Pulse[] = [];
    let rings: Ring[] = [];
    let raf = 0;
    let last = 0;
    let tick = 0;
    let running = true;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / CELL) + 1;
      const rows = Math.ceil(height / CELL) + 1;
      nodes = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          nodes.push({
            x: c * CELL + (Math.random() - 0.5) * CELL * 0.7,
            y: r * CELL + (Math.random() - 0.5) * CELL * 0.7,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      edges = [];
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const len = Math.hypot(dx, dy);
          if (len < LINK) edges.push({ a: i, b: j, len });
        }
      }

      pulses = [];
      rings = [];
    };

    const spawnPulse = () => {
      if (edges.length === 0 || pulses.length >= MAX_PULSES) return;
      pulses.push({
        edge: Math.floor(Math.random() * edges.length),
        t: 0,
        speed: 0.004 + Math.random() * 0.008,
        back: Math.random() > 0.5,
        hue: Math.random() > 0.72 ? 1 : 0,
      });
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!running || now - last < FRAME_MS) return;
      last = now;
      tick += 1;

      ctx.clearRect(0, 0, width, height);

      // links
      ctx.lineWidth = 1;
      for (const edge of edges) {
        const a = nodes[edge.a];
        const b = nodes[edge.b];
        const fade = 1 - edge.len / LINK;
        ctx.strokeStyle = `rgba(${GREEN}, ${0.05 + fade * 0.07})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // hosts, breathing slowly out of step with each other
      for (const node of nodes) {
        const breath = 0.5 + 0.5 * Math.sin(tick * 0.02 + node.phase);
        ctx.fillStyle = `rgba(${GREEN}, ${0.18 + breath * 0.22})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.6 + breath * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // signals in flight
      if (tick % 5 === 0) spawnPulse();
      pulses = pulses.filter((pulse) => {
        const edge = edges[pulse.edge];
        if (!edge) return false;
        const from = pulse.back ? nodes[edge.b] : nodes[edge.a];
        const to = pulse.back ? nodes[edge.a] : nodes[edge.b];
        pulse.t += pulse.speed;

        if (pulse.t >= 1) {
          if (rings.length < 14) {
            rings.push({ x: to.x, y: to.y, r: 0, hue: pulse.hue });
          }
          return false;
        }

        const rgb = pulse.hue ? CYAN : GREEN;
        const x = from.x + (to.x - from.x) * pulse.t;
        const y = from.y + (to.y - from.y) * pulse.t;

        // short tail behind the head
        const tail = Math.max(0, pulse.t - 0.16);
        const tx = from.x + (to.x - from.x) * tail;
        const ty = from.y + (to.y - from.y) * tail;
        const gradient = ctx.createLinearGradient(tx, ty, x, y);
        gradient.addColorStop(0, `rgba(${rgb}, 0)`);
        gradient.addColorStop(1, `rgba(${rgb}, 0.75)`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.fillStyle = `rgba(${rgb}, 0.95)`;
        ctx.beginPath();
        ctx.arc(x, y, 2.1, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      // ping rings where a signal landed
      rings = rings.filter((ring) => {
        ring.r += 1.1;
        const alpha = 1 - ring.r / 34;
        if (alpha <= 0) return false;
        ctx.strokeStyle = `rgba(${ring.hue ? CYAN : GREEN}, ${alpha * 0.5})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.stroke();
        return true;
      });
    };

    const onVisibility = () => {
      running = !document.hidden;
    };

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 180);
    };

    build();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}
