import { mitreTechniques } from "@/data/socDemo";

/** Ordinal blue ramp, lightest = largest, stepped for the dark surface. */
const RAMP = ["#84b9f3", "#519ced", "#338ced", "#2370cd", "#1b64be"];

export default function MitreTechniques() {
  const max = Math.max(...mitreTechniques.map((t) => t.count));

  return (
    <figure className="m-0">
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-text">
          Top MITRE ATT&amp;CK techniques
        </span>
        <span className="font-mono text-[11px] text-faint">rule hits · last 7 d</span>
      </figcaption>

      <ul className="space-y-3">
        {mitreTechniques.map((technique, index) => (
          <li key={technique.id} className="group">
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="truncate text-[13px] text-muted">
                <span className="font-mono text-faint">{technique.id}</span>{" "}
                {technique.name}
              </span>
              <span className="shrink-0 font-mono text-[13px] text-text">
                {technique.count}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
              <div
                className="h-full rounded-full transition-[width] duration-500"
                style={{
                  width: `${(technique.count / max) * 100}%`,
                  background: RAMP[index],
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
