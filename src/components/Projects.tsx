import Image from "next/image";
import { ArrowUpRight, Check, Server, Wrench } from "lucide-react";
import { Github } from "./BrandIcons";
import { profile, projects, type Project } from "@/data/profile";
import ConsolePanel from "./ConsolePanel";
import Section from "./Section";
import Reveal from "./Reveal";

const STATUS = {
  local: { icon: Server, className: "border-accent/30 bg-accent/10 text-accent" },
  active: { icon: Wrench, className: "border-warning/30 bg-warning/10 text-warning" },
  shipped: { icon: Check, className: "border-line bg-surface-2 text-muted" },
} as const;

function StatusBadge({ project }: { project: Project }) {
  const { icon: Icon, className } = STATUS[project.status];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] ${className}`}
    >
      <Icon className="h-3 w-3" aria-hidden />
      {project.statusLabel}
    </span>
  );
}

function Cover({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-line bg-bg-soft ${className}`}
    >
      <Image
        src={project.cover}
        alt={`${project.title} cover artwork`}
        width={640}
        height={360}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent"
      />
    </div>
  );
}

function Chips({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {stack.map((tech) => (
        <li
          key={tech}
          className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  // [0] the flagship, [1] the second security project, the rest is coursework.
  const [flagship, second, ...coursework] = projects;

  return (
    <Section
      id="projects"
      index="02"
      title="Projects"
      kicker="What I build."
      note="Security tooling, mostly written for the SOC I work in."
    >
      {/* ------------------------------------------------------- flagship */}
      <Reveal>
        <article className="card relative overflow-hidden p-6 sm:p-8">
          <div className="bg-grid-fine pointer-events-none absolute inset-0 opacity-40" />
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
          />
          <div className="relative grid gap-6 lg:grid-cols-[1fr_0.82fr] lg:items-center">
            <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  <span className="blink">●</span> Flagship · {flagship.category}
                </p>
                <h3 className="mt-2.5 font-display text-2xl tracking-tight text-text sm:text-[1.75rem]">
                  {flagship.title}
                </h3>
              </div>
              <div className="flex flex-col items-end gap-2">
                <StatusBadge project={flagship} />
                <span className="font-mono text-[11px] text-faint">
                  {flagship.period}
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
              {flagship.summary}
            </p>

            <div className="mt-5">
              <Chips stack={flagship.stack} />
            </div>

            <div className="mt-6">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2.5 text-sm text-text transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Github className="h-4 w-4" />
                View on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            </div>

            <Cover project={flagship} />
          </div>
        </article>
      </Reveal>

      <Reveal delay={0.06} className="mt-4">
        <ConsolePanel />
      </Reveal>

      {/* --------------------------------------- second security project */}
      <Reveal delay={0.06} className="mt-4">
        <article className="card card-hover group grid gap-6 p-6 sm:p-7 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
          <Cover project={second} />
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                {second.category}
              </p>
              <StatusBadge project={second} />
            </div>
            <h3 className="mt-2.5 font-display text-xl tracking-tight text-text">
              {second.title}
            </h3>
            <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted">
              {second.summary}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <Chips stack={second.stack} />
              <p className="font-mono text-[11px] text-faint">{second.period}</p>
            </div>
          </div>
        </article>
      </Reveal>

      {/* ------------------------------------------------- earlier builds */}
      <Reveal delay={0.1}>
        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
          <span className="text-accent">$</span> other projects
        </p>
      </Reveal>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coursework.map((project, i) => (
          <Reveal key={project.title} delay={0.05 * i}>
            <article className="card card-hover group flex h-full flex-col overflow-hidden">
              <Cover project={project} className="rounded-none border-0 border-b" />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl tracking-tight text-text">
                    {project.title}
                  </h3>
                  <span className="shrink-0 font-mono text-[11px] text-faint">
                    {project.period}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-faint">
                  {project.summary}
                </p>
                <div className="mt-auto pt-4">
                  <Chips stack={project.stack} />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-8 text-center font-mono text-[12.5px] text-faint">
          More repositories and experiments live on{" "}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="text-accent underline-offset-4 hover:underline"
          >
            GitHub
          </a>
          .
        </p>
      </Reveal>
    </Section>
  );
}
