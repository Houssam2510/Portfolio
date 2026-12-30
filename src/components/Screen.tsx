"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import type { CaseStudy } from "@/data/types";
import { useContent } from "@/i18n/ContentProvider";
import { shots, type Page } from "@/lib/shots";

/** L'adresse affichée dans la barre : on sait toujours où on est. */
export function address(cs: CaseStudy) {
  return (cs.url ?? cs.repo)?.replace("https://", "");
}

/** La visite glisse d'un écran à l'autre et s'arrête : on lit une image immobile. */
const GLIDE = 900;
const HOLD = 850;

/** Le prochain arrêt : au plus un écran plus bas, de préférence après un grand blanc. */
function nextStop(stops: Page["stops"], from: number, h: number, total: number, w: number) {
  if (from + h >= total) return total;
  let best = from + h * 0.88;
  let score = 0;
  for (const [at, gap] of stops) {
    const step = (at * w - from) / h;
    if (step < 0.45 || step > 1) continue;
    const s = Math.min((gap * w) / (h * 0.12), 1) + step * 0.6;
    if (s > score) [best, score] = [at * w, s];
  }
  return Math.min(best, total);
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Un écran de produit. `tour` déroule la page entière, du haut jusqu'au bas. */
export default function Screen({
  cs,
  tour,
  full,
  sizes,
  alt = "",
}: {
  cs: CaseStudy;
  tour: boolean;
  /** Charge la page entière (elle pèse plus lourd que son haut). */
  full: boolean;
  sizes: string;
  alt?: string;
}) {
  const { ui } = useContent().content;
  const shot = shots[cs.id];
  // Une fois demandée, la page entière reste : elle doit pouvoir remonter.
  const [wanted, setWanted] = useState(full);
  if (full && !wanted) setWanted(true);
  const frame = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const view = frame.current;
    const line = bar.current;
    // Des deux versions, celle que la feuille de style affiche.
    const el = Array.from(view?.querySelectorAll<HTMLElement>(".screen-full") ?? []).find((e) => e.offsetHeight > 0);
    if (!tour || !wanted || !el || !line || !view) return;
    const { stops } = el.classList.contains("narrow") ? shot.narrow : shot.wide;
    for (const img of el.querySelectorAll("img")) img.loading = "eager";
    let on = true;
    const move = (node: HTMLElement, transform: string) => {
      node.style.transition = `transform ${GLIDE}ms cubic-bezier(0.6, 0, 0.15, 1)`;
      node.style.transform = transform;
    };
    (async () => {
      const h = view.clientHeight;
      const total = el.offsetHeight - h;
      let y = 0;
      while (y < total - 1) {
        y = nextStop(stops, y, h, total, el.offsetWidth);
        // On ne part que vers des images prêtes : jamais de flou à l'arrivée.
        const next = Array.from(el.querySelectorAll("img")).filter(
          (img) => img.offsetTop < y + h && img.offsetTop + img.offsetHeight > y - h
        );
        await Promise.all([
          wait(HOLD),
          Promise.race([wait(4000), Promise.all(next.map((img) => img.decode().catch(() => {})))]),
        ]);
        if (!on) return;
        // L'arrêt tombe sur un pixel entier, sinon le petit texte bave.
        const top = view.getBoundingClientRect().top;
        const dpr = window.devicePixelRatio || 1;
        const snapped = top - Math.round((top - y) * dpr) / dpr;
        move(el, `translateY(${-snapped}px)`);
        move(line, `scaleX(${y / total})`);
        await wait(GLIDE);
        if (!on) return;
      }
    })();
    return () => {
      on = false;
      // Les styles de la feuille reprennent : la page remonte en douceur.
      for (const node of [el, line]) {
        node.style.transition = "";
        node.style.transform = "";
      }
    };
  }, [tour, wanted, shot]);

  return (
    <span className="screen" data-tour={tour ? "" : undefined}>
      <span className="screen-bar">
        <strong>{cs.name}</strong>
        <span>{address(cs) ?? ui.status[cs.status]}</span>
        <i ref={bar} />
      </span>
      <span className="screen-view" ref={frame}>
        {/* Les deux versions sont paresseuses : celle qui est cachée ne se charge pas. */}
        {(["wide", "narrow"] as const).map((kind) => {
          const image = { sizes: kind === "wide" ? sizes : "90vw", quality: 90, loading: "lazy" as const };
          return (
            <Fragment key={kind}>
              <Image {...image} src={shot[kind].top} alt={alt} placeholder="blur" className={kind} />
              {wanted && (
                <span className={`screen-full ${kind}`}>
                  {shot[kind].full.map((part, i) => (
                    // Le premier morceau recouvre `top`, déjà net : pas de flou par-dessus.
                    <Image {...image} key={i} src={part} alt="" placeholder={i ? "blur" : "empty"} />
                  ))}
                </span>
              )}
            </Fragment>
          );
        })}
      </span>
    </span>
  );
}
