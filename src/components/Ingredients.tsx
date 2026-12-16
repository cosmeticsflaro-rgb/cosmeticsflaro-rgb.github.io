import { keyIngredients } from "../content/flaro";
import { Molecule } from "./Molecule";

/** Column padding/rules per position: 2 columns from sm, 4 columns from lg. */
const cellClass = [
  "sm:pr-6 lg:pl-0",
  "sm:border-l sm:pl-6 lg:pr-6",
  "sm:pr-6 lg:border-l lg:pl-6",
  "sm:border-l sm:pl-6 lg:pr-0",
];

export function Ingredients() {
  return (
    <section id="ingredients" aria-labelledby="ingredients-title" className="section-pad bg-porcelain">
      <div className="shell">
        <h2 id="ingredients-title" className="display max-w-[22ch] text-[clamp(2.25rem,5vw,3.75rem)]">
          {keyIngredients.heading}
        </h2>

        <ul className="mt-12 grid border-t border-label sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {keyIngredients.items.map((item, i) => (
            <li
              key={item.id}
              className={`flex flex-col border-b border-hairline border-l-hairline py-8 sm:py-10 lg:border-b-0 ${cellClass[i]}`}
            >
              <div className="flex h-36 items-center text-label sm:h-40">
                <Molecule id={item.id} className="h-full w-auto max-w-full" />
              </div>
              <h3 className="display mt-6 text-[1.75rem] leading-tight">{item.name}</h3>
              <p className="mt-3 text-graphite">{item.benefit}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 lg:mt-20">
          <h3 className="text-base font-semibold">{keyIngredients.alsoIncludedHeading}</h3>
          <ul className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {keyIngredients.alsoIncluded.map((name) => (
              <li key={name} className="border-t border-hairline py-3 text-graphite">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
