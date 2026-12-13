import { alsoWorkWith, coreStack } from "@/data/profile";
import { Ansible, Grafana, Wazuh } from "./BrandIcons";
import Section from "./Section";
import Reveal from "./Reveal";

const MARKS = {
  wazuh: Wazuh,
  grafana: Grafana,
  ansible: Ansible,
} as const;

export default function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      title="Stack"
      kicker="Daily drivers."
      note="Three tools do most of the work; everything else sits around them."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {coreStack.map((tool, i) => {
          const Mark = MARKS[tool.mark];
          return (
            <Reveal key={tool.name} delay={0.06 * i}>
              <article className="card card-hover group relative h-full overflow-hidden border-line-strong p-6 sm:p-7">
                {/* always-on accent edge -- the card reads as a panel, not a box */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent/50 via-accent/20 to-transparent transition-opacity group-hover:from-accent group-hover:via-accent/40"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/[0.07] blur-2xl transition-opacity duration-300 group-hover:bg-accent/[0.13]"
                />

                {/* brand mark, set in its own tile */}
                <div className="relative flex items-start justify-between gap-3">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-line-strong bg-bg-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors group-hover:border-accent/40">
                    <Mark className="h-7 w-7 text-accent" />
                  </span>
                  <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    {tool.role}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-[1.75rem] leading-none tracking-tight text-text">
                  {tool.name}
                </h3>
                <p className="relative mt-3 text-[14px] leading-relaxed text-muted">
                  {tool.detail}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-4 rounded-xl border border-line-strong bg-surface p-5 sm:p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
            <span className="text-accent">$</span> also work with
          </p>
          <ul className="mt-3.5 flex flex-wrap gap-2">
            {alsoWorkWith.map((item) => (
              <li
                key={item}
                className="rounded-md border border-line bg-surface-2 px-3 py-1.5 font-mono text-[12.5px] text-text transition-colors hover:border-accent/35 hover:text-accent"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
