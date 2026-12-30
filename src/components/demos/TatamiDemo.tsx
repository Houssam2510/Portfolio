"use client";

import { useState } from "react";
import { useContent } from "@/i18n/ContentProvider";

/** Membres fictifs. `belt` est la couleur de la ceinture. */
const MEMBERS = [
  { name: "Inès B.", belt: "#f4f3ee" },
  { name: "Olivier R.", belt: "#e8c52b" },
  { name: "Maya T.", belt: "#e5781e" },
  { name: "Samuel G.", belt: "#4fa35c" },
  { name: "Léa D.", belt: "#4fa35c" },
  { name: "Yanis K.", belt: "#3f74cf" },
  { name: "Chloé M.", belt: "#8a5a3a" },
  { name: "Adam L.", belt: "#050505" },
];

export default function TatamiDemo() {
  const t = useContent().content.demos.tatami;
  const [present, setPresent] = useState<Set<string>>(() => new Set(["Maya T.", "Adam L."]));

  const toggle = (name: string) =>
    setPresent((prev) => {
      const next = new Set(prev);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  const full = present.size === MEMBERS.length;

  return (
    <div className="d-tatami">
      <div className="d-tatami-head">
        <strong>{t.title}</strong>
        <span aria-live="polite">
          {full ? t.done : `${present.size} / ${MEMBERS.length} ${t.count}`}
        </span>
      </div>
      <div className="d-tatami-grid">
        {MEMBERS.map((m) => (
          <button key={m.name} type="button" aria-pressed={present.has(m.name)} onClick={() => toggle(m.name)}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <circle cx="12" cy="12" r="10.5" />
              <path d="M7 12.4l3.4 3.4L17 9" pathLength={1} />
            </svg>
            <span>{m.name}</span>
            <i style={{ background: m.belt }} />
          </button>
        ))}
      </div>
      <button type="button" className="d-tatami-reset" onClick={() => setPresent(new Set())}>
        {t.reset}
      </button>
    </div>
  );
}
