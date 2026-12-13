import { FileText, Mail, MapPin, Phone } from "lucide-react";
import { Facebook, Github, Linkedin, WhatsApp } from "./BrandIcons";
import { achievements, profile } from "@/data/profile";
import ContactForm from "./ContactForm";
import Section from "./Section";
import Reveal from "./Reveal";
import TabCard from "./TabCard";

const details = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
  { icon: MapPin, label: "Location", value: profile.location },
];

/** An entry with no href (Facebook, until a URL is set) is dropped. */
const links = [
  { icon: Linkedin, label: "LinkedIn", href: profile.linkedin, external: true },
  { icon: Github, label: "GitHub", href: profile.github, external: true },
  { icon: Facebook, label: "Facebook", href: profile.facebook, external: true },
  { icon: WhatsApp, label: "WhatsApp", href: profile.whatsapp, external: true },
  { icon: Mail, label: "Email", href: `mailto:${profile.email}` },
  { icon: FileText, label: "Resume", href: profile.cv, download: true },
].filter((link) => Boolean(link.href));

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
      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
        {/* ------------------------------------------------ the details */}
        <Reveal>
          <TabCard
            label="Contact details"
            bodyClassName="flex h-full flex-col p-6 sm:p-7"
          >
            <ul className="space-y-5">
              {details.map((item) => {
                const row = (
                  <>
                    <item.icon
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      strokeWidth={1.7}
                    />
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-accent-2">
                        {item.label}
                      </span>
                      <span className="mt-1.5 block break-words text-[15.5px] font-medium text-text">
                        {item.value}
                      </span>
                    </span>
                  </>
                );

                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="flex gap-3.5 transition-opacity hover:opacity-80"
                      >
                        {row}
                      </a>
                    ) : (
                      <div className="flex gap-3.5">{row}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* -------------------------------------------- quick links */}
            <div className="mt-auto border-t border-line pt-6">
              <ul className="flex flex-wrap gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      download={link.download || undefined}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer noopener" : undefined}
                      className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface-2 px-3.5 py-2.5 text-[13.5px] text-text transition-colors hover:border-accent/45 hover:bg-surface-3 hover:text-accent"
                    >
                      <link.icon className="h-4 w-4 text-accent-2" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </TabCard>
        </Reveal>

        {/* --------------------------------------------------- the form */}
        <Reveal delay={0.08}>
          <TabCard
            label="Send a message"
            tone="green"
            bodyClassName="h-full p-6 sm:p-7"
          >
            <ContactForm />
          </TabCard>
        </Reveal>
      </div>
    </Section>
  );
}
