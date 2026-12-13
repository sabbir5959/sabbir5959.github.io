import Image from "next/image";
import { ArrowUpRight, Award, GraduationCap, Users } from "lucide-react";
import {
  certifications,
  education,
  experience,
  leadership,
  profile,
} from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";
import TabCard from "./TabCard";

export default function Experience() {
  return (
    <Section
      id="experience"
      index="01"
      title="Work"
      kicker="The day job."
      note="SOC engineering at US Bangla Group, and the credential behind it."
    >
      {/* roles -- the part that matters, given room to breathe */}
      <div className="grid gap-4 lg:grid-cols-2">
        {experience.map((role, i) => (
          <Reveal key={role.title} delay={0.06 * i}>
            <TabCard
              label={role.current ? `${role.period} · current` : role.period}
              tone={role.current ? "green" : "cyan"}
              bodyClassName={`overflow-hidden p-6 sm:p-7 ${
                role.current ? "border-accent/30" : ""
              }`}
            >
              {role.current ? (
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-[3px] bg-accent/70"
                />
              ) : null}

              <h3 className="font-display text-2xl tracking-tight text-text">
                {role.title}
              </h3>
              <p className="mt-1 text-[14px] text-accent">{role.org}</p>

              {role.detail ? (
                <p className="mt-4 text-[14px] leading-relaxed text-muted">
                  {role.detail}
                </p>
              ) : null}
            </TabCard>
          </Reveal>
        ))}
      </div>

      {/* the credential, shown as the document it is */}
      {certifications.map((cert) => (
        <Reveal key={cert.name} delay={0.12} className="mt-4">
          <TabCard
            label={`Certification · ${cert.issuer}`}
            tone="green"
            bodyClassName="grid gap-6 overflow-hidden p-5 sm:p-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center"
          >
            <a
              href={cert.pdf}
              target="_blank"
              rel="noreferrer noopener"
              className="relative block overflow-hidden rounded-lg border border-line bg-bg-soft"
              aria-label={`Open the ${cert.name} certificate as a PDF`}
            >
              <Image
                src={cert.image}
                alt={`${cert.name} certificate issued to ${profile.name}`}
                width={1400}
                height={1104}
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </a>

            <div>
              <Award className="h-5 w-5 text-accent" strokeWidth={1.6} />

              <h3 className="mt-3 font-display text-2xl tracking-tight text-text">
                {cert.name}
              </h3>
              <p className="mt-1 text-[14px] text-accent">{cert.issuer}</p>

              <dl className="mt-5 grid max-w-sm grid-cols-[auto_1fr] gap-x-6 gap-y-2 font-mono text-[11.5px]">
                <dt className="text-faint">Issued</dt>
                <dd className="text-text">{cert.date}</dd>
                <dt className="text-faint">Renews</dt>
                <dd className="text-text">{cert.renews}</dd>
                <dt className="text-faint">Credential</dt>
                <dd className="text-text">{cert.credentialId}</dd>
              </dl>

              <a
                href={cert.pdf}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2.5 text-sm text-text transition-colors hover:border-accent/40 hover:text-accent"
              >
                View certificate (PDF)
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </TabCard>
        </Reveal>
      ))}

      {/* study and clubs, kept short */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Reveal delay={0.18}>
          <TabCard label="Education" bodyClassName="h-full p-5 sm:p-6">
            <GraduationCap className="h-5 w-5 text-accent-2" strokeWidth={1.6} />
            {education.map((item) => (
              <div key={item.title} className="mt-4 first:mt-4">
                <p className="text-[14px] font-medium leading-snug text-text">
                  {item.title}
                </p>
                <p className="mt-1 font-mono text-[11.5px] leading-relaxed text-muted">
                  {item.org} · {item.period}
                </p>
              </div>
            ))}
          </TabCard>
        </Reveal>

        <Reveal delay={0.24}>
          <TabCard label="Leadership" bodyClassName="h-full p-5 sm:p-6">
            <Users className="h-5 w-5 text-accent-2" strokeWidth={1.6} />
            {leadership.map((item) => (
              <div key={item.org} className="mt-4 first:mt-4">
                <p className="text-[14px] font-medium leading-snug text-text">
                  {item.title.split(" - ")[0]}
                </p>
                <p className="mt-1 font-mono text-[11.5px] text-muted">
                  {item.org} · {item.period}
                </p>
              </div>
            ))}
          </TabCard>
        </Reveal>
      </div>
    </Section>
  );
}
