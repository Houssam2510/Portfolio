"use client";

import { useState } from "react";
import { useContent } from "@/i18n/ContentProvider";

/** Chaque ligne écrite renvoie à sa source ; sans source, elle est refusée. */
export default function CarrivDemo() {
  const t = useContent().content.demos.carriv;
  const [active, setActive] = useState(0);
  const line = t.lines[active];

  return (
    <div className="d-carriv">
      <div className="d-carriv-sheet">
        <strong>{t.cv}</strong>
        {t.lines.map((l, i) => (
          <button
            key={l.text}
            type="button"
            aria-pressed={i === active}
            data-refused={l.from === null ? "" : undefined}
            onClick={() => setActive(i)}
          >
            {l.text}
          </button>
        ))}
      </div>
      <div className="d-carriv-source" data-refused={line.from === null ? "" : undefined} aria-live="polite">
        <strong>{line.from === null ? t.refused : t.source}</strong>
        <p key={active}>{line.from ?? t.refusedWhy}</p>
      </div>
    </div>
  );
}
