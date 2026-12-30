"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Fait avancer un index tout seul, seulement quand la zone est à l'écran, et
 * s'arrête pour de bon dès que le visiteur prend la main (`take`).
 */
export function useCycle(zone: RefObject<HTMLElement | null>, count: number, ms: number, start = 0) {
  const [index, setIndex] = useState(start);
  const [playing, setPlaying] = useState(false);
  const visible = useRef(false);

  useEffect(() => {
    const el = zone.current;
    if (!el || prefersStill()) return;
    // Mis en marche après le montage : le serveur rend l'état immobile.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlaying(true);
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [zone]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      if (visible.current && !document.hidden) setIndex((i) => (i + 1) % count);
    }, ms);
    return () => clearInterval(t);
  }, [playing, count, ms]);

  const take = (i: number) => {
    setPlaying(false);
    setIndex(i);
  };
  return { index, playing, setPlaying, take };
}
