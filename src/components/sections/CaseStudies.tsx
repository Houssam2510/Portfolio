"use client";

import Project, { Arrow } from "@/components/Project";
import SectionHeading from "@/components/SectionHeading";
import { contact } from "@/data";
import { useContent } from "@/i18n/ContentProvider";

export default function CaseStudies() {
  const { content } = useContent();
  const { cases, others } = content.sections;

  return (
    <section id="travaux">
      <div className="band-ink projects-head">
        <div className="wrap">
          <SectionHeading title={cases.title} intro={cases.intro} />
        </div>
      </div>
      {content.caseStudies
        .filter((c) => c.kind === "main")
        .map((cs) => (
          <Project key={cs.id} cs={cs} />
        ))}

      <div className="band-ink others">
        <div className="wrap">
          <SectionHeading title={others.title} />
          <ul>
            {content.caseStudies
              .filter((c) => c.kind === "other")
              .map((cs) => (
                <li key={cs.id} id={cs.id} data-reveal="1">
                  <h3>{cs.name}</h3>
                  <p>{cs.pitch}</p>
                  {cs.repo ? (
                    <a href={cs.repo} target="_blank" rel="noopener" aria-label={`${content.ui.viewCode}, ${cs.name}`}>
                      {content.ui.viewCode} <Arrow />
                    </a>
                  ) : (
                    <span>{content.ui.status[cs.status]}</span>
                  )}
                </li>
              ))}
          </ul>
          <a href={contact.github} target="_blank" rel="noopener" className="btn">
            {others.more} <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
