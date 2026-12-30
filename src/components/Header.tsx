"use client";

import Link from "next/link";
import NameRoll from "@/components/NameRoll";
import type { Theme } from "@/hooks/useTheme";
import { locales } from "@/i18n/config";
import { useContent } from "@/i18n/ContentProvider";

/** Barre flottante. Son repère prend la couleur du projet qu'on regarde. */
export default function Header({ theme, toggleTheme }: { theme: Theme; toggleTheme: () => void }) {
  const { content, locale } = useContent();
  const other = locales.find((l) => l !== locale)!;
  const { ui } = content;
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#accueil" data-jump="1" className="brand">
          <NameRoll />
        </a>

        <nav className="topnav">
          {content.navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} data-jump="1" data-nav={link.id}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-tools">
          {/* Un vrai lien vers l'autre langue : indexable, partageable, et
              fonctionnel sans JavaScript. */}
          <Link href={`/${other}`} hrefLang={other} title={ui.switchLanguage} aria-label={ui.switchLanguage} className="tool">
            {other.toUpperCase()}
          </Link>
          <button type="button" onClick={toggleTheme} title={ui.toggleTheme} aria-label={ui.toggleTheme} className="tool">
            <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true">
              <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d={theme === "dark" ? "M10 3a7 7 0 0 0 0 14z" : "M10 3a7 7 0 0 1 0 14z"} fill="currentColor" />
            </svg>
          </button>
          <button
            type="button"
            title={`${ui.paletteLabel} (Ctrl K)`}
            aria-label={ui.openPalette}
            className="tool palette-btn"
            onClick={() => window.dispatchEvent(new CustomEvent("pf:open-palette"))}
          >
            <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M12.8 12.8 18 18" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
          <a href="#contact" data-jump="1" className="header-cta">
            {ui.contact}
          </a>
        </div>
      </div>
    </header>
  );
}
