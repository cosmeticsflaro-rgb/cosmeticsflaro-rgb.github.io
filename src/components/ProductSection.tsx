import type { RefObject } from "react";
import { attributes, directions, ingredientList, product } from "../content/flaro";
import { site } from "../config/site";
import { Accordion } from "./Accordion";
import { BuyLink, CtaNote } from "./BuyLink";
import { attributeIcons } from "./AttributeStrip";
import { ProductGallery } from "./ProductGallery";

export function ProductSection({ buyRef }: { buyRef?: RefObject<HTMLDivElement | null> }) {
  return (
    <section id="product" aria-labelledby="product-title" className="section-pad">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-x-12">
        <div className="min-w-0 lg:col-span-6">
          <ProductGallery />
        </div>

        <div className="min-w-0 lg:col-span-6 xl:col-span-5 xl:col-start-8">
          <h2 id="product-title" className="display text-[clamp(2.25rem,3.6vw,3rem)]">
            {product.sectionHeading}
          </h2>
          <p className="measure mt-5 text-graphite sm:text-lg">{product.intro}</p>

          <div className="mt-10 border-t border-label pt-8">
            <h3 className="text-xl font-bold leading-snug">{product.name}</h3>
            <div className="measure mt-4 space-y-3 text-graphite">
              {product.description.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>

            <div className="mt-7">
              <h4 className="text-sm font-semibold">{product.keyActivesLabel}</h4>
              {/* 2×2 on phones (no dangling dividers when wrapping); one ruled row from sm */}
              <ul className="mt-2 grid grid-cols-2 gap-y-1 text-base font-medium sm:flex sm:flex-wrap sm:items-center">
                {product.keyActives.map((a, i) => (
                  <li key={a} className={i > 0 ? "sm:ml-3 sm:border-l sm:border-hairline sm:pl-3" : ""}>
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Attributes">
              {attributes.map((a) => {
                const Icon = attributeIcons[a.id];
                return (
                  <li
                    key={a.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-sm font-medium"
                  >
                    <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                    {a.label}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Purchase panel: the only place on a light ground where blue surrounds the action */}
          <div ref={buyRef} className="mt-8 bg-lather p-5 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <p className="leading-tight">
                <span className="block text-sm font-semibold text-graphite">MRP</span>
                <span className="text-4xl font-bold tracking-tight">{site.product.mrpLabel}</span>{" "}
                <span className="text-sm text-graphite">(inclusive of all taxes)</span>
              </p>
              <p className="text-sm font-medium text-graphite">{product.netVolume}</p>
            </div>
            <BuyLink cta="product" className="mt-5 w-full">
              {product.buyCta}
            </BuyLink>
            <div className="mt-3">
              <CtaNote>Opens the FLARO product page in a new tab.</CtaNote>
            </div>
          </div>

          <div className="mt-10">
            <Accordion
              headingLevel={4}
              items={[
                { id: "directions", title: directions.heading, content: <p>{directions.full}</p> },
                {
                  id: "ingredients",
                  title: "Ingredients",
                  content: <p className="text-sm leading-relaxed">{ingredientList}</p>,
                },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
