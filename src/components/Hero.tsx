import Image from "next/image";
import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { Github } from "./BrandIcons";
import { BASE_PATH, heroStats, profile } from "@/data/profile";
import Reveal from "./Reveal";
import Terminal from "./Terminal";

const PHOTO_URL = `${BASE_PATH}${profile.photo}`;

/** Clips an overlay to the portrait's own silhouette. */
const silhouette = {
  WebkitMaskImage: `url(${PHOTO_URL})`,
  maskImage: `url(${PHOTO_URL})`,
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
} as const;

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
          {/* ------------------------------------------------- portrait */}
          <Reveal delay={0.06}>
            <div className="relative mx-auto w-full max-w-[380px] lg:max-w-[430px]">
              {/* glow behind the shoulders, clear of the face */}
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 top-1/2 -z-10 rounded-[50%] opacity-20 blur-3xl"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 70%, #1b9e68 0%, #0e5f43 45%, transparent 75%)",
                }}
              />

              <div className="relative">
                <Image
                  src={profile.photo}
                  alt={`${profile.name}, ${profile.role}`}
                  width={880}
                  height={880}
                  priority
                  className="h-auto w-full"
                />
                {/* A slow scan pass is the only overlay -- static scanlines
                    across a portrait just read as a degraded photo. */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={silhouette}
                >
                  <div
                    className="scan-sweep h-28 w-full"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent, rgba(45,224,138,0.22), transparent)",
                    }}
                  />
                </div>
              </div>

              <p className="mt-1 text-center font-mono text-[11px] tracking-[0.2em] text-faint">
                <span className="text-accent">&gt;</span> {profile.role.toUpperCase()}
                <span className="caret ml-1 inline-block h-[0.9em] w-[6px] translate-y-[1px] bg-accent align-middle" />
              </p>
            </div>
          </Reveal>

          {/* ----------------------------------------- name + about copy */}
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 font-mono text-xs text-muted backdrop-blur">
                <span className="blink inline-block h-2 w-2 rounded-full bg-good" />
                {profile.availability}
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl">
                <span className="text-gradient">MD Sabbir</span>
                <br />
                <span className="text-gradient">Hossain</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-5 font-mono text-sm text-accent sm:text-[15px]">
                {profile.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                {profile.summaryLong}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-transform hover:-translate-y-0.5"
                >
                  View my work
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </a>
                <a
                  href={profile.cv}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-5 py-3 text-sm text-text transition-colors hover:bg-surface-2"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
                  aria-label="Email Sabbir"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
                  aria-label="GitHub profile"
                >
                  <Github className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-faint">
                <MapPin className="h-3.5 w-3.5" />
                {profile.location}
              </p>
            </Reveal>
          </div>
        </div>

        {/* ------------------------------------- live console + key facts */}
        <Reveal delay={0.1}>
          <div className="mt-14 sm:mt-16">
            <Terminal />
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
            {heroStats.map((stat) => (
              <div key={stat.label} className="bg-surface px-5 py-5">
                <dd className="font-mono text-2xl font-semibold text-text">
                  {stat.value}
                </dd>
                <dt className="mt-1.5 text-[13px] font-medium text-muted">
                  {stat.label}
                </dt>
                <p className="mt-0.5 font-mono text-[11px] text-faint">{stat.note}</p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
