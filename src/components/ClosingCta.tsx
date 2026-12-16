import { forwardRef } from "react";
import { about, hero, product } from "../content/flaro";
import { site } from "../config/site";
import { BuyLink } from "./BuyLink";

export const ClosingCta = forwardRef<HTMLElement>(function ClosingCta(_, ref) {
  return (
    <section ref={ref} aria-labelledby="closing-title" className="on-black relative overflow-hidden bg-label text-bottle">
      {/* the wordmark, as it runs up the bottle's band */}
      <span
        aria-hidden="true"
        className="wordmark pointer-events-none absolute -bottom-6 -left-3 hidden rotate-180 select-none text-[11rem] text-smoke [writing-mode:vertical-rl] lg:block"
      >
        FLARO
      </span>
      <div className="shell relative section-pad flex flex-col items-center text-center">
        <h2 id="closing-title" className="display max-w-[18ch] text-[clamp(2.25rem,6vw,4.5rem)] font-normal">
          {about.closer}
        </h2>
        <p className="mt-6 text-mist sm:text-lg">
          {product.name}, {site.product.netVolume}
          <span className="mx-2 inline-block h-3 w-px bg-smoke align-middle" aria-hidden="true" />
          {product.mrp}
        </p>
        <BuyLink cta="closing" className="mt-10 w-full sm:w-auto">
          {hero.primaryCta}
        </BuyLink>
      </div>
    </section>
  );
});
