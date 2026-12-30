"use client";

import { useEffect, useRef, useState } from "react";
import { demos } from "@/components/demos";
import Kinetic from "@/components/Kinetic";
import Screen from "@/components/Screen";
import type { CaseStudy } from "@/data/types";
import { prefersStill } from "@/hooks/useCycle";
import { useContent } from "@/i18n/ContentProvider";

export default function Project({ cs }: { cs: CaseStudy }) {
  const { ui, demos: texts } = useContent().content;
  const demo = demos[cs.id];
  const href = cs.url ?? cs.repo;

  return (
    <article id={cs.id} className="project" data-project={cs.id}>
      <div className="wrap">
        <header>
          <h3>
            <Kinetic text={cs.name} />
          </h3>
          <p className="project-pitch">{cs.pitch}</p>
          <div className="project-links">
            <span>{ui.status[cs.status]}</span>
            {href ? (
              <a href={href} target="_blank" rel="noopener" className="btn">
                {cs.url ? ui.viewLive : ui.viewCode}
                <Arrow />
              </a>
            ) : (
              <span>{ui.privateRepo}</span>
            )}
          </div>
        </header>

        <div className="project-stage" data-reveal="1">
          {demo && (
            <div className="project-demo">
              <p className="project-hint">
                {texts[demo.hint].hint}
                <span>{texts.note}</span>
              </p>
              <demo.Demo />
            </div>
          )}
          <Preview cs={cs} href={href} />
        </div>

        <div className="project-facts">
          {cs.stats && (
            <dl>
              {cs.stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p>
            {cs.tags.join(", ")}
            {cs.note && <span>{cs.note}</span>}
          </p>
        </div>

        {cs.hood && (
          <details className="hood">
            <summary>{ui.underTheHood}</summary>
            <div className="hood-body">
              <div>
                <h4>{ui.theProblem}</h4>
                <p>{cs.hood.problem}</p>
                <h4>{ui.theDecision}</h4>
                <p>{cs.hood.decision}</p>
              </div>
              <div>
                <h4>{cs.hood.codeLabel}</h4>
                <pre tabIndex={0} role="group" aria-label={cs.hood.codeLabel}>
                  {cs.hood.code}
                </pre>
              </div>
            </div>
          </details>
        )}
      </div>
    </article>
  );
}

/**
 * La vraie page du projet. Au survol, le panneau s'ouvre par-dessus la démo et
 * la page défile en entier ; sur écran tactile, elle défile en arrivant.
 */
function Preview({ cs, href }: { cs: CaseStudy; href?: string }) {
  const [tour, setTour] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const start = (ms: number) => {
    clearTimeout(timer.current);
    if (!prefersStill()) timer.current = setTimeout(() => setTour(true), ms);
  };
  const stop = () => {
    clearTimeout(timer.current);
    setTour(false);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: hover)").matches || prefersStill()) return;
    const io = new IntersectionObserver(([e]) => setTour(e.intersectionRatio > 0.7), { threshold: [0, 0.7, 0.8] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const screen = <Screen cs={cs} tour={tour} full sizes="(max-width: 1000px) 100vw, 2040px" alt={cs.screenshotAlt ?? cs.name} />;
  return (
    <div
      ref={ref}
      className="project-shot"
      data-tour={tour ? "" : undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && start(140)}
      onPointerLeave={(e) => e.pointerType === "mouse" && stop()}
      onFocus={(e) => e.target.matches(":focus-visible") && start(0)}
      onBlur={stop}
    >
      {href ? (
        <a href={href} target="_blank" rel="noopener">
          {screen}
        </a>
      ) : (
        <div>{screen}</div>
      )}
    </div>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
