import { severityBreakdown, severityMeta } from "@/data/socDemo";

/**
 * Severity is a status encoding: every row carries its own word, glyph and
 * count, so the colour is redundant rather than load-bearing.
 */
export default function SeverityBreakdown() {
  const total = severityBreakdown.reduce((sum, row) => sum + row.count, 0);
  const max = Math.max(...severityBreakdown.map((row) => row.count));

  return (
    <figure className="m-0">
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-text">Alerts by severity</span>
        <span className="font-mono text-[11px] text-faint">{total} triaged · 24 h</span>
      </figcaption>

      <ul className="space-y-3.5">
        {severityBreakdown.map((row) => {
          const meta = severityMeta[row.severity];
          const pct = (row.count / max) * 100;
          return (
            <li key={row.severity}>
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[13px] text-muted">
                  <span
                    aria-hidden
                    className="flex h-4 w-4 items-center justify-center rounded-[4px] font-mono text-[9px] font-bold text-on-accent"
                    style={{ background: meta.color }}
                  >
                    {meta.glyph}
                  </span>
                  {meta.label}
                </span>
                <span className="font-mono text-[13px] text-text">{row.count}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-surface-3">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${pct}%`, background: meta.color }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
