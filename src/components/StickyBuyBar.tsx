import { AnimatePresence, m } from "framer-motion";
import { site } from "../config/site";
import { BuyLink } from "./BuyLink";

/**
 * Thumb-zone purchase bar for phones and tablets. Shown once the hero CTA
 * has scrolled away; hidden again while the closing CTA or footer is on
 * screen so two buy buttons never stack.
 */
export function StickyBuyBar({ visible }: { visible: boolean }) {
  const p = site.product;
  return (
    <AnimatePresence>
      {visible && (
        <m.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-bottle/95 shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.18)] backdrop-blur-sm lg:hidden"
        >
          <div className="shell flex items-center gap-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <span className="flex h-12 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-frame)] bg-porcelain">
              <img
                src="/images/flaro-revitalize-strengthen-shampoo-250ml-thumb.webp"
                alt=""
                width={96}
                height={254}
                className="h-11 w-auto"
              />
            </span>
            <p className="min-w-0 flex-1 leading-tight">
              <span className="sr-only">{p.name}, </span>
              <span className="block whitespace-nowrap text-base font-bold">MRP {p.mrpLabel}</span>
              <span className="mt-0.5 block truncate text-xs font-medium text-graphite">
                {p.netVolume}
                <span className="hidden min-[400px]:inline"> | {p.shortName}</span>
              </span>
            </p>
            <BuyLink variant="compact" cta="sticky-bar" className="min-h-12 shrink-0 px-4">
              Buy now
            </BuyLink>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
