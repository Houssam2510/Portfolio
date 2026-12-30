"use client";

import { useState } from "react";
import { useContent } from "@/i18n/ContentProvider";

const START = 8 * 60;
const END = 23 * 60;
const pct = (m: number) => `${((m - START) / (END - START)) * 100}%`;
const pad = (m: number) => String(m % 60).padStart(2, "0");
const duration = (m: number) => `${Math.floor(m / 60)} h ${pad(m)}`;

/** Le temps qui reste vraiment : jusqu'au coucher, moins ce qui est déjà pris. */
export default function SanadeDemo() {
  const { content, locale } = useContent();
  const t = content.demos.sanade;
  const clock = (m: number) => (locale === "fr" ? duration(m) : `${Math.floor(m / 60)}:${pad(m)}`);
  const [now, setNow] = useState(17 * 60 + 30);
  const taken = t.blocks.reduce((sum, b) => sum + Math.max(0, b.to - Math.max(b.from, now)), 0);
  const left = END - now - taken;

  return (
    <div className="d-sanade">
      <p>
        {t.now} {clock(now)}.
      </p>
      <p className="d-sanade-left" aria-live="polite">
        {left > 0 ? (
          <>
            {t.left} <strong>{duration(left)}</strong>
          </>
        ) : (
          t.over
        )}
      </p>
      <div className="d-sanade-day">
        <div className="d-sanade-track">
          <span className="d-sanade-past" style={{ width: pct(now) }} />
          {t.blocks.map((b) => (
            <span
              key={b.label}
              className="d-sanade-block"
              data-past={b.to <= now ? "" : undefined}
              style={{ left: pct(b.from), width: `${((b.to - b.from) / (END - START)) * 100}%` }}
            >
              <em>{b.label}</em>
            </span>
          ))}
          <span className="d-sanade-now" style={{ left: pct(now) }} />
        </div>
        <input
          type="range"
          min={START}
          max={END}
          step={10}
          value={now}
          aria-label={t.slider}
          aria-valuetext={clock(now)}
          onChange={(e) => setNow(Number(e.target.value))}
        />
      </div>
    </div>
  );
}
