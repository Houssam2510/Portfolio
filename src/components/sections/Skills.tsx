"use client";

import { useRef, type CSSProperties } from "react";
import SectionHeading from "@/components/SectionHeading";
import { useCycle } from "@/hooks/useCycle";
import { useContent } from "@/i18n/ContentProvider";

/**
 * On choisit un projet, ses outils s'allument et la section prend sa couleur.
 * Pas de barres de pourcentage : un « 86 % en Python » ne se vérifie pas.
 */
export default function Skills() {
  const { content } = useContent();
  const { skills } = content.sections;
  const zone = useRef<HTMLElement>(null);
  const projects = content.caseStudies.filter((c) => content.skills.some((s) => s.usedIn.includes(c.name)));
  const { index, take } = useCycle(zone, projects.length, 3200);
  const current = projects[index];

  return (
    <section id="capacites" ref={zone} className="tools" data-project={current.id}>
      <div className="wrap">
        <SectionHeading title={skills.title} intro={skills.intro} />
        <div className="tools-pick" role="group" aria-label={content.sections.cases.title}>
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={i === index}
              onPointerEnter={(e) => e.pointerType === "mouse" && take(i)}
              onFocus={(e) => e.target.matches(":focus-visible") && take(i)}
              onClick={() => take(i)}
            >
              {p.name}
            </button>
          ))}
        </div>
        {content.skillGroups.map((g) => (
          <div key={g.id} className="tools-group">
            <h3>{g.label}</h3>
            <ul>
              {content.skills
                .filter((s) => s.category === g.id)
                .map((s, i) => (
                  <li
                    key={s.name}
                    data-on={s.usedIn.includes(current.name) ? "" : undefined}
                    style={{ "--i": i } as CSSProperties}
                  >
                    {/* La version large, invisible, réserve la place : rien ne bouge autour. */}
                    <span aria-hidden="true">{s.name}</span>
                    <span>{s.name}</span>
                    <span className="sr-only"> ({s.usedIn})</span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
