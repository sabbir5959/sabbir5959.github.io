import { alsoWorkWith, coreStack } from "@/data/profile";
import { Ansible, Grafana, Wazuh } from "./BrandIcons";
import Section from "./Section";
import Reveal from "./Reveal";
import TabCard from "./TabCard";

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
              <TabCard label={tool.role} bodyClassName="overflow-hidden p-6 sm:p-7">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/[0.07] blur-2xl transition-colors duration-300 group-hover:bg-accent/[0.13]"
                />

                <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-xl border border-line-strong bg-bg-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors group-hover:border-accent/40">
                  <Mark className="h-7 w-7 text-accent" />
                </span>

                <h3 className="relative mt-5 font-display text-[1.75rem] leading-none tracking-tight text-text">
                  {tool.name}
                </h3>
                <p className="relative mt-3 text-[14px] leading-relaxed text-muted">
                  {tool.detail}
                </p>
              </TabCard>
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
