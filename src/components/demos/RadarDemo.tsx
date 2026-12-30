"use client";

import { useState } from "react";
import { useContent } from "@/i18n/ContentProvider";

/** Un tour de balayage, en secondes. Doit suivre `radar-sweep` dans globals.css. */
const TURN = 8;
/** Position de chaque offre sur l'écran : angle (degrés) et distance au centre. */
const SPOTS = [
  { a: 38, r: 78 },
  { a: 112, r: 128 },
  { a: 305, r: 112 },
  { a: 205, r: 92 },
  { a: 160, r: 158 },
  { a: 258, r: 160 },
];

export default function RadarDemo() {
  const t = useContent().content.demos.radar;
  const [min, setMin] = useState(55);
  const kept = t.jobs.filter((j) => j.score >= min);

  return (
    <div className="d-radar">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        {[60, 120, 180].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} className="d-radar-ring" />
        ))}
        <path d="M200 20V380M20 200H380" className="d-radar-ring" />
        <g className="d-radar-sweep">
          <path d="M200 200L200 20A180 180 0 0 0 110 44.1Z" />
          <path d="M200 200V20" className="d-radar-hand" />
        </g>
        {t.jobs.map((j, i) => {
          const { a, r } = SPOTS[i % SPOTS.length];
          const rad = (a * Math.PI) / 180;
          return (
            <g
              key={j.title}
              // Arrondi : le serveur et le navigateur doivent écrire le même nombre.
              transform={`translate(${(200 + r * Math.sin(rad)).toFixed(1)} ${(200 - r * Math.cos(rad)).toFixed(1)})`}
              className="d-radar-spot"
              data-kept={j.score >= min ? "" : undefined}
            >
              {/* L'écho part quand l'aiguille passe sur l'offre. */}
              <circle r="7" className="d-radar-echo" style={{ animationDelay: `${((a / 360) * TURN - TURN).toFixed(2)}s` }} />
              <circle r="6" />
              <text x="13" y="5">
                {j.score}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="d-radar-side">
        <label>
          <span>
            {t.threshold} <output>{min}</output>
          </span>
          <input
            type="range"
            min={20}
            max={95}
            value={min}
            onChange={(e) => setMin(Number(e.target.value))}
            style={{ "--fill": `${((min - 20) / 75) * 100}%` } as React.CSSProperties}
          />
        </label>
        <ul>
          {kept.map((j) => (
            <li key={j.title}>
              <span>
                {j.title}
                <small>{j.place}</small>
              </span>
              <b>{j.score}</b>
            </li>
          ))}
          {kept.length === 0 && <li>{t.empty}</li>}
        </ul>
        <p>{t.delay}</p>
      </div>
    </div>
  );
}
