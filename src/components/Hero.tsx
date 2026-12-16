import { forwardRef } from "react";
import { m } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { hero, product } from "../content/flaro";
import { site } from "../config/site";
import { BuyLink, CtaNote } from "./BuyLink";

const ease = [0.22, 1, 0.36, 1] as const;

/** The black label band from the bottle, with the wordmark reading bottom-to-top. */
function LabelBand() {
  return (
    <m.div
      aria-hidden="true"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 0.75, ease }}
      style={{ originY: 0 }}
      className="relative hidden w-[5.5rem] shrink-0 bg-label lg:block xl:w-24"
    >
      <m.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="wordmark absolute bottom-[18%] left-1/2 -translate-x-1/2 rotate-180 text-[3.6rem] text-bottle [writing-mode:vertical-rl] xl:text-[4rem]"
      >
        FLARO
      </m.span>
    </m.div>
  );
}

/** Each headline line rises out of its own mask. */
function Line({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <m.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay, ease }}
      >
        {children}
      </m.span>
    </span>
  );
}

const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, delay },
});

export const Hero = forwardRef<HTMLDivElement>(function Hero(_, ctaRef) {
  const p = site.product;
  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex">
      <LabelBand />

      <div className="min-w-0 flex-1">
        <div
          className="shell grid items-center gap-x-10 pb-12 pt-6 sm:pt-10 lg:min-h-[min(calc(100svh-4.5rem),56rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-y-0 lg:py-16 xl:gap-x-16
            [grid-template-areas:'title'_'image'_'cta'_'story']
            lg:[grid-template-areas:'title_image'_'story_image'_'cta_image']"
        >
          {/* Title */}
          <div className="[grid-area:title] lg:self-end">
            <h1 id="hero-title" className="font-sans text-[clamp(2.75rem,10vw,5.75rem)] font-extrabold leading-[0.98] tracking-[-0.01em] text-label">
              <Line delay={0.15}>BEYOND</Line>
              <Line delay={0.25}>THE WASH.</Line>
              <span className="sr-only"> {p.name}</span>
            </h1>
            <m.p {...fadeIn(0.5)} className="mt-5 max-w-[30ch] text-lg font-medium leading-snug text-graphite sm:text-xl">
              {hero.promise}
            </m.p>
          </div>

          {/* Product */}
          <m.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="relative -mx-4 my-2 [grid-area:image] sm:mx-0 lg:my-0"
          >
            <picture>
              <source
                type="image/webp"
                srcSet={`${p.heroWebp300} 300w, ${p.heroWebp} 560w`}
                sizes="(min-width: 1024px) 340px, 200px"
              />
              <img
                src={p.heroImage}
                width={560}
                height={1200}
                alt="FLARO Revitalize & Strengthen Shampoo, 250 ml: a white bottle with a black flip cap and a black vertical label band with the FLARO wordmark. Label lists key actives Niacinamide, Rice Protein, Squalane and Caffeine; vegan, sulfate free, paraben free; for all hair types."
                fetchPriority="high"
                decoding="async"
                className="mx-auto h-[clamp(18rem,46svh,26rem)] w-auto max-w-full object-contain sm:h-[30rem] lg:h-[min(74svh,44rem)]"
              />
            </picture>
          </m.div>

          {/* Story */}
          <m.div {...fadeIn(0.6)} className="[grid-area:story] lg:mt-10">
            <h2 className="display text-[1.75rem] leading-tight sm:text-3xl">{hero.subheading}</h2>
            <div className="measure mt-4 space-y-3 text-graphite sm:text-lg">
              {hero.body.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </m.div>

          {/* Actions */}
          <m.div {...fadeIn(0.45)} className="mb-10 [grid-area:cta] lg:mb-0 lg:mt-8 lg:self-start">
            <div ref={ctaRef} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
              <BuyLink cta="hero" className="w-full sm:w-auto">
                {hero.primaryCta}
              </BuyLink>
              <a
                href="#ingredients"
                className="group inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap font-semibold text-label underline decoration-hairline decoration-1 underline-offset-[6px] transition-colors hover:decoration-label sm:justify-start"
              >
                {hero.secondaryCta}
                <ArrowDown aria-hidden="true" className="size-4 transition-transform group-hover:translate-y-0.5" strokeWidth={2} />
              </a>
            </div>
            <div className="mt-4 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-5">
              <CtaNote>{product.mrp}</CtaNote>
              <p className="text-sm text-graphite">{hero.fineprint}</p>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
});
