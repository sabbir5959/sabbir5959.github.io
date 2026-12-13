"use client";

import { useState } from "react";
import { hourlyAlerts } from "@/data/socDemo";

const WIDTH = 760;
const HEIGHT = 170;
const GAP = 2;

/** Rounded at the data end, square on the baseline. */
function barPath(x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, h, w / 2);
  return [
    `M ${x} ${y + h}`,
    `L ${x} ${y + radius}`,
    `Q ${x} ${y} ${x + radius} ${y}`,
    `L ${x + w - radius} ${y}`,
    `Q ${x + w} ${y} ${x + w} ${y + radius}`,
    `L ${x + w} ${y + h}`,
    "Z",
  ].join(" ");
}

export default function HourlyAlertsChart() {
  const [hovered, setHovered] = useState<number | null>(null);

  const max = Math.max(...hourlyAlerts.map((d) => d.count));
  const niceMax = Math.ceil(max / 5) * 5;
  const barWidth = WIDTH / hourlyAlerts.length - GAP;
  const ticks = [0, niceMax / 2, niceMax];

  return (
    <figure className="m-0">
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-text">Alert volume by hour</span>
        <span className="font-mono text-[11px] text-faint">
          last 24 h · peak {max} alerts at 15:00
        </span>
      </figcaption>

      <div
        className="relative"
        onMouseLeave={() => setHovered(null)}
        onBlur={() => setHovered(null)}
      >
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full"
          role="img"
          aria-label="Bar chart of security alert volume for each hour of the last 24 hours. Values range from 3 to 27 alerts, peaking in the afternoon."
        >
          {/* recessive gridlines */}
          {ticks.map((tick) => {
            const y = HEIGHT - (tick / niceMax) * HEIGHT;
            return (
              <line
                key={tick}
                x1={0}
                x2={WIDTH}
                y1={y}
                y2={y}
                stroke="var(--border)"
                strokeWidth={1}
              />
            );
          })}

          {hourlyAlerts.map((point, index) => {
            const h = Math.max((point.count / niceMax) * (HEIGHT - 6), 3);
            const x = index * (barWidth + GAP);
            const y = HEIGHT - h;
            const isActive = hovered === index;

            return (
              <g key={point.hour}>
                <path
                  d={barPath(x, y, barWidth, h, 4)}
                  fill="var(--series-1)"
                  opacity={hovered === null || isActive ? 1 : 0.45}
                  style={{ transition: "opacity 140ms ease" }}
                />
                {/* oversized hit target */}
                <rect
                  x={x - GAP / 2}
                  y={0}
                  width={barWidth + GAP}
                  height={HEIGHT}
                  fill="transparent"
                  tabIndex={0}
                  role="button"
                  aria-label={`${point.hour}:00 — ${point.count} alerts`}
                  onMouseEnter={() => setHovered(index)}
                  onFocus={() => setHovered(index)}
                  style={{ cursor: "pointer", outline: "none" }}
                />
              </g>
            );
          })}
        </svg>

        {/* tooltip -- clamped so it never leaves the plot area */}
        {hovered !== null ? (
          <div
            className="pointer-events-none absolute top-1 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg border border-line-strong bg-surface-3 px-2.5 py-1.5 font-mono text-[11px] shadow-lg shadow-black/50"
            style={{
              left: `${Math.min(
                92,
                Math.max(8, ((hovered + 0.5) / hourlyAlerts.length) * 100),
              )}%`,
            }}
          >
            <span className="text-faint">{hourlyAlerts[hovered].hour}:00 </span>
            <span className="text-text">{hourlyAlerts[hovered].count} alerts</span>
          </div>
        ) : null}

        {/* axis labels sit under the bar they name */}
        <div className="relative mt-2 h-4">
          {[0, 6, 12, 18, 23].map((index) => (
            <span
              key={index}
              className="absolute -translate-x-1/2 font-mono text-[10px] text-faint"
              style={{
                left: `${Math.min(
                  96,
                  Math.max(4, ((index + 0.5) / hourlyAlerts.length) * 100),
                )}%`,
              }}
            >
              {hourlyAlerts[index].hour}:00
            </span>
          ))}
        </div>
      </div>

      <details className="mt-4 font-mono text-[11px] text-faint">
        <summary className="cursor-pointer select-none hover:text-muted">
          View as table
        </summary>
        <div className="mt-2 max-h-40 overflow-auto rounded-lg border border-line">
          <table className="w-full text-left">
            <thead className="bg-surface-2 text-muted">
              <tr>
                <th scope="col" className="px-3 py-1.5 font-medium">Hour</th>
                <th scope="col" className="px-3 py-1.5 font-medium">Alerts</th>
              </tr>
            </thead>
            <tbody>
              {hourlyAlerts.map((point) => (
                <tr key={point.hour} className="border-t border-line">
                  <td className="px-3 py-1">{point.hour}:00</td>
                  <td className="px-3 py-1 text-text">{point.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
