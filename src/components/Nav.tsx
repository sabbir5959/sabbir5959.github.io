"use client";

import { useEffect, useState } from "react";
import { Download, Menu, Shield, X } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { navItems, profile } from "@/data/profile";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-bg/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-mono text-sm font-medium tracking-tight"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-surface-2">
            <Shield className="h-4 w-4 text-accent" strokeWidth={2} />
          </span>
          <span className="hidden sm:inline">
            <span className="text-text">sabbir</span>
            <span className="text-faint">@soc</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={`rounded-md px-3 py-2 font-mono text-[13px] transition-colors ${
                  active === item.id
                    ? "text-accent"
                    : "text-muted hover:text-text"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-line-strong hover:text-text sm:flex"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn profile"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-line-strong hover:text-text sm:flex"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.cv}
            download
            className="hidden items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3.5 py-2 text-[13px] font-medium text-accent transition-colors hover:bg-accent/15 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-line bg-bg/95 backdrop-blur-xl lg:hidden">
          <ul className="mx-auto grid max-w-6xl gap-1 px-5 py-4 sm:px-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 font-mono text-sm text-muted hover:bg-surface-2 hover:text-text"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex gap-2">
              <a
                href={profile.cv}
                download
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3 py-2.5 text-sm font-medium text-accent"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-muted"
                aria-label="GitHub profile"
              >
                <Github className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
