import { molecules } from "./molecule-data";
import type { IngredientId } from "../content/flaro";

const descriptions: Record<IngredientId, string> = {
  niacinamide: "Structural formula of niacinamide",
  "rice-protein": "Structural formula of a short peptide chain, the building block of hydrolyzed rice protein",
  squalane: "Structural formula of squalane",
  caffeine: "Structural formula of caffeine",
};

/** Skeletal-formula line drawing of one of the four key actives. */
export function Molecule({ id, className = "" }: { id: IngredientId; className?: string }) {
  const m = molecules[id];
  return (
    <svg viewBox="0 0 200 140" role="img" aria-label={descriptions[id]} className={`molecule ${className}`}>
      <path d={m.d} />
      {m.labels.map((l, i) => (
        <text key={i} x={l.x} y={l.y} textAnchor={l.anchor}>
          {l.parts.map(([t, isSub], j) =>
            isSub ? (
              <tspan key={j} fontSize="8" dy="3">
                {t}
              </tspan>
            ) : (
              <tspan key={j} dy={j > 0 && l.parts[j - 1][1] ? -3 : 0}>
                {t}
              </tspan>
            ),
          )}
        </text>
      ))}
    </svg>
  );
}
