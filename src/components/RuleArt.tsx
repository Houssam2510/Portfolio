/** Une petite scène par règle. Animées en CSS quand la carte est à l'écran. */
export default function RuleArt({ index }: { index: number }) {
  if (index === 0)
    // Le signal hésitant d'un modèle passe dans du code et ressort net.
    return (
      <svg viewBox="0 0 320 200" aria-hidden="true" className="art art-signal">
        <path pathLength={1} d="M0 100C12 40 22 150 34 96S54 30 66 112 86 170 98 88 116 60 130 100" />
        <rect x="130" y="62" width="60" height="76" rx="10" />
        <path pathLength={1} className="art-out" d="M190 100H226V64H262V136H298V100H320" />
      </svg>
    );
  if (index === 1)
    // Les tests s'allument un à un ; un seul en échec bloque tout.
    return (
      <svg viewBox="0 0 320 200" aria-hidden="true" className="art art-tests">
        {Array.from({ length: 28 }, (_, i) => (
          <rect
            key={i}
            x={8 + (i % 7) * 44}
            y={14 + Math.floor(i / 7) * 44}
            width="34"
            height="34"
            rx="8"
            data-fail={i === 17 ? "" : undefined}
            style={{ animationDelay: `${i * 55}ms` }}
          />
        ))}
      </svg>
    );
  // Rempart : 4 % puis 50 % de précision, sur les mêmes dépôts.
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" className="art art-bars">
      <path d="M0 180H320" />
      <rect x="40" y="172.8" width="90" height="7.2" />
      <rect x="190" y="90" width="90" height="90" />
      <text x="85" y="160">
        4 %
      </text>
      <text x="235" y="76">
        50 %
      </text>
    </svg>
  );
}
