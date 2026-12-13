import { achievements, participations } from "@/data/profile";
import AchievementDeck from "./AchievementDeck";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Achievements() {
  if (achievements.length === 0) return null;

  return (
    <Section
      id="achievements"
      index="05"
      title="Honors"
      kicker="Achievements."
      note="Competitive security and programming: where I placed, and against how many."
    >
      <Reveal>
        <AchievementDeck items={achievements} />
      </Reveal>

      {participations.length > 0 ? (
        <Reveal delay={0.2}>
          <div className="mt-10 rounded-xl border border-line-strong bg-surface p-5 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              <span className="text-accent">$</span> also took part in
            </p>
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {participations.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-line bg-surface-2 px-3 py-1.5 font-mono text-[12.5px] text-text"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ) : null}
    </Section>
  );
}
