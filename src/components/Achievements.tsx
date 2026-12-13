import { Flag, Medal, Trophy } from "lucide-react";
import { achievements } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";
import TabCard from "./TabCard";

/** CTF entries get the flag; anything with a placement gets the trophy. */
function iconFor(kind: string, result?: string) {
  if (kind.toLowerCase().includes("ctf")) return Flag;
  return result ? Trophy : Medal;
}

export default function Achievements() {
  if (achievements.length === 0) return null;

  return (
    <Section
      id="achievements"
      index="05"
      title="Honors"
      kicker="Capture the flag."
      note="Competitive security -- CTFs, competitions and the places they led."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item, i) => {
          const Icon = iconFor(item.kind, item.result);
          return (
            <Reveal key={`${item.title}-${item.date}`} delay={0.05 * i}>
              <TabCard
                label={`${item.kind} · ${item.date}`}
                tone={item.result ? "green" : "cyan"}
                bodyClassName="p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <Icon className="h-5 w-5 text-accent" strokeWidth={1.6} />
                  {item.result ? (
                    <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-[10.5px] text-accent">
                      {item.result}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 text-[17px] font-semibold leading-snug text-text">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-mono text-[12px] text-accent-2">
                  {item.org}
                </p>

                {item.detail ? (
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                    {item.detail}
                  </p>
                ) : null}
              </TabCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
