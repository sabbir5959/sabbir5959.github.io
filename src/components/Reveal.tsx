import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger, 0-1. Shifts where in the scroll range the reveal starts. */
  delay?: number;
  className?: string;
};

/**
 * Scroll reveal with no JavaScript: a CSS scroll-driven animation.
 *
 * Where `animation-timeline: view()` is unsupported -- or the visitor prefers
 * reduced motion -- the rule never applies and the content is simply visible.
 * Nothing on this page is ever hidden behind a script that might not run.
 */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <div
      className={className ? `reveal ${className}` : "reveal"}
      style={{ "--reveal-start": `${Math.round(delay * 100)}%` } as CSSProperties}
    >
      {children}
    </div>
  );
}
