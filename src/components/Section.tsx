import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  /** Two-digit order marker shown in the eyebrow chip. */
  index: string;
  /** One word. It is the label in the nav and in the chip. */
  title: string;
  /** Short display headline -- keep it to two or three words. */
  kicker?: string;
  /** The long version of the headline, set small underneath it. */
  note?: string;
  children: ReactNode;
  className?: string;
};

export default function Section({
  id,
  index,
  title,
  kicker,
  note,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${className}`}>
      {/* divider -- gives the page a visible spine between sections */}
      <span aria-hidden className="hairline absolute inset-x-0 top-0 h-px" />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-10 sm:mb-14">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-md border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                <span className="text-accent/55">{index}</span>
                <span aria-hidden className="h-3 w-px bg-accent/25" />
                {title}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-line-strong via-line to-transparent" />
            </div>

            {kicker ? (
              <h2 className="mt-5 font-display text-[2.25rem] leading-[1.05] tracking-tight text-text sm:text-[3.25rem]">
                {kicker}
              </h2>
            ) : null}

            {note ? (
              <p className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-muted">
                {note}
              </p>
            ) : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
