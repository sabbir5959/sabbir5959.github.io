import { ArrowUpRight, BookOpen } from "lucide-react";
import { publications } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";
import TabCard from "./TabCard";

export default function Publications() {
  if (publications.length === 0) return null;

  return (
    <Section
      id="publications"
      index="04"
      title="Research"
      kicker="Published work."
      note="Peer-reviewed conference work on machine learning and image analysis."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {publications.map((paper, i) => (
          <Reveal key={paper.doi} delay={0.06 * i}>
            <TabCard
              label={`${paper.publisher} · ${paper.date}`}
              bodyClassName="p-6"
            >
              <BookOpen className="h-5 w-5 text-accent-2" strokeWidth={1.6} />

              <h3 className="mt-4 text-[17px] font-semibold leading-snug text-text">
                {paper.title}
              </h3>

              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                {paper.venue}
                {paper.pages ? ` · pp. ${paper.pages}` : null}
              </p>

              <p className="mt-3 text-[12.5px] leading-relaxed text-faint">
                {paper.authors.map((author, index) => (
                  <span key={author}>
                    {index > 0 ? ", " : null}
                    <span
                      className={
                        author.toLowerCase().includes("sabbir hossain")
                          ? "text-text"
                          : undefined
                      }
                    >
                      {author}
                    </span>
                  </span>
                ))}
              </p>

              <a
                href={`https://doi.org/${paper.doi}`}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-5 inline-flex items-center gap-1.5 font-mono text-[12px] text-accent transition-colors hover:text-accent-2"
                aria-label={`Open "${paper.title}" at its DOI`}
              >
                DOI: {paper.doi}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </TabCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
