"use client";

import SectionHeading from "@/components/SectionHeading";
import { useContent } from "@/i18n/ContentProvider";

export default function Timeline() {
  const { content } = useContent();
  return (
    <section id="parcours" className="wrap section">
      <SectionHeading title={content.sections.timeline.title} />
      <ol className="career">
        {content.timeline.map((e) => (
          <li key={e.title} data-reveal="1">
            <p className="career-date">{e.date}</p>
            <div>
              <h3>{e.title}</h3>
              {e.org && <p>{e.org}</p>}
            </div>
            <div className="career-lines">
              {e.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
