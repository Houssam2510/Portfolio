"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type UIEvent } from "react";
import Kinetic from "@/components/Kinetic";
import NameRoll from "@/components/NameRoll";
import Screen from "@/components/Screen";
import { prefersStill, useCycle } from "@/hooks/useCycle";
import { useContent } from "@/i18n/ContentProvider";

/** Temps d'arrêt sur un écran avant qu'il s'agrandisse et se déroule. */
const DWELL = 480;
const SLIDE = 4800;

/**
 * L'ouverture. Le projet actif donne sa couleur au fond et sa fin à la phrase.
 * Le curseur parcourt les écrans rangés de biais ; s'il s'arrête, l'écran
 * s'agrandit et déroule la page entière.
 */
export default function Hero() {
  const { hero, ui, caseStudies } = useContent().content;
  const items = caseStudies.filter((c) => c.kind === "main");
  const zone = useRef<HTMLElement>(null);
  const { index: active, playing, setPlaying, take } = useCycle(zone, items.length, SLIDE);
  // Un demi-tour du nom à chaque changement de projet.
  const [turned, setTurned] = useState({ active, turn: 0 });
  if (turned.active !== active) setTurned({ active, turn: turned.turn + 1 });
  const turn = turned.turn;
  const [tour, setTour] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const row = useRef<HTMLUListElement>(null);
  /** Jusqu'à quand ignorer le défilement : c'est nous qui faisons glisser la rangée. */
  const gliding = useRef(0);
  const dwell = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Les pages entières n'arrivent qu'une fois l'ouverture affichée.
  useEffect(() => {
    const go = () => setLoaded(true);
    const t = setTimeout(go, 1800);
    return () => {
      clearTimeout(t);
      clearTimeout(dwell.current);
    };
  }, []);

  // Sur téléphone, l'avance automatique fait aussi glisser la rangée.
  useEffect(() => {
    const ul = row.current;
    if (!ul || !playing || ul.scrollWidth <= ul.clientWidth + 1) return;
    const li = ul.children[active] as HTMLElement;
    gliding.current = Date.now() + 1200;
    ul.scrollTo({ left: li.offsetLeft - (ul.children[0] as HTMLElement).offsetLeft, behavior: "smooth" });
  }, [active, playing]);

  const settle = () => {
    clearTimeout(dwell.current);
    if (!prefersStill()) dwell.current = setTimeout(() => setTour(true), DWELL);
  };
  const leave = () => {
    clearTimeout(dwell.current);
    setTour(false);
  };

  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse") return;
    // La position choisit l'écran : ils ne se volent pas le curseur en bougeant.
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.min(items.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * items.length)));
    // Agrandi, l'écran garde le curseur, comme la place d'où on l'a ouvert.
    if (tour) {
      if (i !== active && !(e.target as Element).closest('[data-pos="on"]')) leave();
      return;
    }
    if (i !== active || playing) take(i);
    settle();
  };

  // Sur téléphone la rangée glisse : l'écran le plus à gauche devient l'actif.
  const onScroll = (e: UIEvent<HTMLUListElement>) => {
    if (Date.now() < gliding.current) return;
    const ul = e.currentTarget;
    const step = ul.scrollWidth / items.length;
    const i = Math.min(items.length - 1, Math.round(ul.scrollLeft / step));
    if (i !== active) {
      setTour(false);
      take(i);
    }
    settle();
  };

  const current = items[active];
  return (
    <section id="accueil" ref={zone} className="hero" data-project={current.id} data-tour={tour ? "" : undefined}>
      <div className="wrap hero-text">
        <h1>
          <NameRoll turn={turn} />
          <span className="sr-only"> {hero.statement}</span>
          <span className="hero-line" aria-hidden="true">
            <span>{hero.verb}</span> <Kinetic key={current.id} text={current.line ?? ""} now />
          </span>
        </h1>
        <p>{hero.role}</p>
      </div>

      <div className="shelf">
        <ul
          ref={row}
          onPointerDown={(e) => {
            if (e.pointerType === "mouse") return;
            // Le doigt reprend la main sur l'avance automatique.
            gliding.current = 0;
            setPlaying(false);
          }}
          onPointerMove={onPointerMove}
          onPointerLeave={leave}
          onScroll={onScroll}
          aria-label={hero.shelfLabel}
        >
          {items.map((cs, i) => (
            <li
              key={cs.id}
              data-pos={i === active ? "on" : i < active ? "before" : "after"}
              style={
                {
                  "--i": i,
                  "--after": i > active ? 1 : 0,
                  zIndex: items.length - Math.abs(i - active),
                } as CSSProperties
              }
            >
              <a
                href={`#${cs.id}`}
                data-jump="1"
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && take(i)}
                aria-label={`${hero.see} : ${cs.name}`}
              >
                <Screen
                  cs={cs}
                  tour={tour && i === active}
                  full={loaded && i === active}
                  sizes="(max-width: 820px) 130vw, 2040px"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap hero-foot">
        <ol aria-hidden="true">
          {items.map((cs, i) => (
            <li key={cs.id} data-on={i === active ? "" : undefined} data-play={playing ? "" : undefined}>
              {cs.name}
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setPlaying(!playing)}>
          {playing ? ui.pause : ui.play}
        </button>
      </div>
    </section>
  );
}
