import { Droplet, FlaskConicalOff, Leaf, Sprout, Waves, type LucideIcon } from "lucide-react";
import { attributes, type AttributeId } from "../content/flaro";

/** Icons follow the pack: sprout (vegan), flask (sulfate-free), leaf (paraben-free). */
export const attributeIcons: Record<AttributeId, LucideIcon> = {
  vegan: Sprout,
  "sulfate-free": FlaskConicalOff,
  "paraben-free": Leaf,
  "all-hair-types": Waves,
  volume: Droplet,
};

export function AttributeStrip() {
  return (
    <section aria-label="Product attributes" className="border-y border-hairline">
      <ul className="shell grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {attributes.map((a, i) => {
          const Icon = attributeIcons[a.id];
          return (
            <li
              key={a.id}
              className={`flex items-center gap-3 py-5 sm:py-6 lg:justify-center lg:border-l lg:border-hairline lg:first:border-l-0 ${
                i === attributes.length - 1 ? "col-span-2 justify-center border-t border-hairline sm:col-span-1 sm:border-t-0" : ""
              } ${i % 2 === 1 ? "pl-4 sm:pl-0" : ""}`}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-label">
                <Icon aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.5} />
              </span>
              <span className="text-sm font-semibold leading-tight sm:text-base">{a.label}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
