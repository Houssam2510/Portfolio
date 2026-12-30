"use client";

import { useEffect } from "react";

const SECTION_IDS = ["accueil", "travaux", "approche", "capacites", "parcours", "contact"];

/** Le lien de navigation actif et la couleur de l'en-tête suivent le défilement. Une seule frame en vol à la fois. */
export function useScrollChrome() {
  useEffect(() => {
    // Résolus une fois : les sections et les liens de nav sont statiques.
    const sections = SECTION_IDS.map((id) => document.getElementById(id));
    const navLinks = Array.from(document.querySelectorAll<HTMLElement>("header [data-nav]"));
    const header = document.querySelector("header");
    let last = document.querySelector<HTMLElement>("main [data-project]") ?? undefined;
    let turn = 0;
    const worlds = Array.from(document.querySelectorAll<HTMLElement>("main [data-project]"));

    const update = () => {
      // Hauteur réelle de l'en-tête collant, pour scroll-margin-top.
      if (header) {
        document.documentElement.style.setProperty(
          "--jump-offset",
          `${Math.round(header.getBoundingClientRect().height)}px`
        );
      }

      // Le projet qui passe sous l'en-tête lui prête sa couleur.
      const under = worlds.find((w) => {
        const r = w.getBoundingClientRect();
        return r.top <= 40 && r.bottom > 40;
      });
      if (header) {
        header.dataset.project = under?.dataset.project ?? "";
        // Le nom roule quand on entre dans un autre projet.
        if (under !== last) header.style.setProperty("--turn", String(++turn));
        last = under;
      }

      const anchor = window.innerHeight * 0.4;
      let active = 0;
      sections.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top <= anchor) active = i;
      });
      navLinks.forEach((a) => a.toggleAttribute("data-active", a.dataset.nav === sections[active]?.id));
    };

    let raf: number | null = null;
    const schedule = () => {
      if (raf !== null) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        update();
      });
    };

    update();
    // Le hero et les outils changent de projet sans défilement.
    const mo = new MutationObserver(schedule);
    worlds.forEach((w) => mo.observe(w, { attributeFilter: ["data-project"] }));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      mo.disconnect();
      if (raf !== null) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
}
