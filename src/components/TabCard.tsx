import type { ReactNode } from "react";

type TabCardProps = {
  /** Short label shown in the folder tab. Set in mono, uppercased by CSS. */
  label: ReactNode;
  /** Tab accent. "cyan" is the default; "green" marks the live/current one. */
  tone?: "cyan" | "green";
  children: ReactNode;
  className?: string;
  /** Extra classes for the panel itself (padding, layout). */
  bodyClassName?: string;
};

const TONE = {
  cyan: { text: "text-accent-2", dot: "bg-accent-2" },
  green: { text: "text-accent", dot: "bg-accent" },
} as const;

/**
 * Panel with a folder tab above its top-left corner -- the shape used for
 * every card on the page. See `.notch` in globals.css for the angled edge.
 */
export default function TabCard({
  label,
  tone = "cyan",
  children,
  className = "",
  bodyClassName = "",
}: TabCardProps) {
  const { text, dot } = TONE[tone];

  return (
    <div className={`tab-card flex h-full flex-col ${className}`}>
      {/* tab: outer draws the 1px outline, inner is the face */}
      <div className="notch relative z-10 w-fit bg-line-strong p-px pb-0">
        <div className="notch bg-surface-2 py-1.5 pl-3.5 pr-8">
          <span
            className={`flex items-center gap-2 whitespace-nowrap font-mono text-[11px] tracking-[0.12em] ${text}`}
          >
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
            {label}
          </span>
        </div>
      </div>

      <div
        className={`tab-body card card-hover group relative -mt-px flex-1 border-line-strong ${bodyClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
