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
            <article
              className={`card relative h-full overflow-hidden p-6 sm:p-7 ${
                role.current ? "border-accent/25" : ""
              }`}
            >
              {role.current ? (
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-[3px] bg-accent/70"
                />
              ) : null}

              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                  {role.period}
                </span>
                {role.current ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10.5px] text-accent">
                    <span className="blink inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                    current
                  </span>
                ) : null}
              </div>

              <h3 className="mt-3 font-display text-2xl tracking-tight text-text">
                {role.title}
              </h3>
              <p className="mt-1 text-[14px] text-accent">{role.org}</p>

              {role.detail ? (
                <p className="mt-4 text-[14px] leading-relaxed text-muted">
                  {role.detail}
                </p>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>

      {/* the credential, shown as the document it is */}
      {certifications.map((cert) => (
        <Reveal key={cert.name} delay={0.12} className="mt-4">
          <article className="card group grid gap-6 overflow-hidden p-5 sm:p-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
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
              <div className="flex items-center gap-2.5">
                <Award className="h-4.5 w-4.5 text-accent" strokeWidth={1.6} />
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
                  Certification
                </p>
              </div>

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
          </article>
        </Reveal>
      ))}

      {/* study and clubs, kept short */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Reveal delay={0.18}>
          <div className="card h-full p-5">
            <GraduationCap className="h-4.5 w-4.5 text-accent" strokeWidth={1.6} />
            <p className="mt-3.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
              Education
            </p>
            {education.map((item) => (
              <div key={item.title} className="mt-2.5">
                <p className="text-[13.5px] leading-snug text-text">{item.title}</p>
                <p className="mt-0.5 font-mono text-[11px] text-faint">
                  {item.org.replace(
                    "Military Institute of Science and Technology (MIST)",
                    "MIST",
                  )}{" "}
                  · {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="card h-full p-5">
            <Users className="h-4.5 w-4.5 text-accent" strokeWidth={1.6} />
            <p className="mt-3.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
              Leadership
            </p>
            {leadership.map((item) => (
              <div key={item.org} className="mt-2.5">
                <p className="text-[13.5px] leading-snug text-text">
                  {item.title.split(" - ")[0]}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-faint">
                  {item.org} · {item.period}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
