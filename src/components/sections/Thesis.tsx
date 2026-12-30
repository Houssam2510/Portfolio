"use client";

import type { CSSProperties } from "react";
import RuleArt from "@/components/RuleArt";
import SectionHeading from "@/components/SectionHeading";
import { useContent } from "@/i18n/ContentProvider";

/** Trois cartes qui s'empilent en défilant. */
export default function Thesis() {
  const { content } = useContent();
  return (
    <section id="approche" className="section rules">
      <div className="wrap">
        <SectionHeading title={content.sections.thesis.title} />
        {content.principles.map((p, i) => (
          <article key={p.title} data-reveal="1" style={{ "--i": i } as CSSProperties}>
            <div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <dl>
                {p.proofs.map((proof) => (
                  <div key={proof.label}>
                    <dt>{proof.label}</dt>
                    <dd>{proof.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <RuleArt index={i} />
          </article>
        ))}
      </div>
    </section>
  );
}
