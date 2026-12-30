"use client";

import { Fragment, useState } from "react";
import { useContent } from "@/i18n/ContentProvider";

/** Un chemin d'attaque ne vaut que si tous ses maillons tiennent. */
export default function RempartDemo() {
  const t = useContent().content.demos.rempart;
  const [cut, setCut] = useState([false, false]);
  // Le lien n° 0 (attaquant → SSRF) n'a pas de correctif ici.
  const firstCut = cut.indexOf(true);
  const reachable = (step: number) => firstCut === -1 || step <= firstCut + 1;
  const open = firstCut === -1;

  return (
    <div className="d-rempart" data-open={open ? "" : undefined}>
      <ol>
        {t.steps.map((s, i) => (
          <Fragment key={s.label}>
            <li data-on={reachable(i) ? "" : undefined}>
              <strong>{s.label}</strong>
              <code>{s.detail}</code>
            </li>
            {i >= 1 && i <= 2 && (
              <li className="d-rempart-link" data-on={reachable(i + 1) ? "" : undefined}>
                <button
                  type="button"
                  aria-pressed={cut[i - 1]}
                  onClick={() => setCut((c) => c.map((v, k) => (k === i - 1 ? !v : v)))}
                >
                  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                    <circle cx="5" cy="5" r="2.6" />
                    <circle cx="5" cy="15" r="2.6" />
                    <path d="M7.2 6.6 17 14.5M7.2 13.4 17 5.5" />
                  </svg>
                  <code>{t.cuts[i - 1]}</code>
                </button>
              </li>
            )}
          </Fragment>
        ))}
      </ol>
      <p aria-live="polite">{open ? t.open : t.closed}</p>
    </div>
  );
}
