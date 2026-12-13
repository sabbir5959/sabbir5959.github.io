import { Download, Mail, MapPin, Phone } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { achievements, profile } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "View repositories",
    href: profile.github,
    external: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect",
    href: profile.linkedin,
    external: true,
  },
];

export default function Contact() {
  return (
    <Section
      id="contact"
      /* Honors sits at 05 once it has entries; without it Contact is 05. */
      index={achievements.length > 0 ? "06" : "05"}
      title="Contact"
      kicker="Let's talk."
      note="Open to SOC, detection engineering and blue team roles."
    >
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="card h-full p-6 sm:p-8">
            <p className="text-[15px] leading-relaxed text-muted">
              If you are hiring for a security operations team, or want to talk
              about Wazuh detection rules and SOC tooling, my inbox is open.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              Send an email
            </a>
            <a
              href={profile.cv}
              download
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface-2 px-5 py-3 text-sm text-text transition-colors hover:bg-surface-3 sm:w-auto sm:justify-start"
            >
              <Download className="h-4 w-4" />
              Download CV (PDF)
            </a>
            <p className="mt-6 inline-flex items-center gap-2 font-mono text-[12px] text-faint">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="grid h-full gap-3 sm:grid-cols-2">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noreferrer noopener" : undefined}
                  className="card card-hover flex h-full flex-col justify-between gap-5 p-5"
                >
                  <channel.icon className="h-5 w-5 text-accent" strokeWidth={1.75} />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                      {channel.label}
                    </p>
                    <p className="mt-1.5 break-all text-[14px] text-text">
                      {channel.value}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
