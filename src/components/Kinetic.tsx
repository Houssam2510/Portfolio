"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { prefersStill } from "@/hooks/useCycle";

/**
 * Un titre dont les lettres s'ouvrent, d'étroites et fines à larges et denses,
 * quand il arrive à l'écran. Les lecteurs d'écran reçoivent la phrase entière.
 */
export default function Kinetic({ text, now = false }: { text: string; now?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || now || prefersStill()) return;
    // Armé par le script : sans JavaScript, le titre reste simplement visible.
    el.dataset.armed = "";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.in = "";
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [now]);

  const words = text.split(" ");
  // Rang de la première lettre de chaque mot, pour décaler les départs.
  const starts = words.map((_, i) => words.slice(0, i).join("").length);
  return (
    <span className="kinetic" ref={ref} data-in={now ? "" : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <Fragment key={wi}>
            <span className="k-word">
              {Array.from(w).map((c, ci) => (
                <span key={ci} style={{ "--l": starts[wi] + ci } as CSSProperties}>
                  {c}
                </span>
              ))}
            </span>{" "}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
