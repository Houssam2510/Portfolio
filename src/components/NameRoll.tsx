import type { CSSProperties } from "react";

/**
 * Le logotype. Chaque lettre est un prisme : quand `turn` augmente (ou au
 * survol, dans l'en-tête), la vague passe et les lettres roulent d'un demi-tour,
 * du plein au contour puis au plein. Uniquement des transformations : le
 * navigateur n'a rien à remettre en page.
 */
export default function NameRoll({ turn }: { turn?: number }) {
  return (
    <span className="roll" style={turn === undefined ? undefined : ({ "--turn": turn } as CSSProperties)}>
      <span className="sr-only">Houssam Nadir</span>
      {["Houssam", "Nadir"].map((word, w) => (
        <span key={word} aria-hidden="true" className="roll-word">
          {Array.from(word).map((c, i) => (
            <span key={i} style={{ "--l": w * 7 + i } as CSSProperties}>
              <i>{c}</i>
              <i>{c}</i>
              <i>{c}</i>
              <i>{c}</i>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
