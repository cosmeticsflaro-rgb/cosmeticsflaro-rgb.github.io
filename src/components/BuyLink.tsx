import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { NEW_TAB_HINT, STORE_URL } from "../config/site";

type Variant = "primary" | "compact" | "text";

const styles: Record<Variant, string> = {
  primary:
    "group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-[var(--radius-button)] bg-rinse px-6 text-center text-base font-bold text-bottle transition-[background-color,transform] duration-200 hover:bg-rinse-deep active:scale-[0.985]",
  compact:
    "group inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-[var(--radius-button)] bg-rinse px-4 text-sm font-bold text-bottle transition-colors duration-200 hover:bg-rinse-deep",
  text: "group inline-flex items-center gap-1 font-semibold text-rinse underline decoration-1 underline-offset-4 hover:decoration-2",
};

/**
 * The only way the site links to the store. Always opens STORE_URL from
 * src/config/site.ts in a new tab with rel="noopener noreferrer", so moving
 * to a different store is a one-line change. Labels never name the store.
 * `cta` names the placement (e.g. "hero"); add analytics on data-cta later.
 */
export function BuyLink({
  children,
  variant = "primary",
  cta,
  className = "",
}: {
  children: ReactNode;
  variant?: Variant;
  cta: string;
  className?: string;
}) {
  return (
    <a
      href={STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={cta}
      className={`${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className={`shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
          variant === "text" ? "size-4" : "size-[1.15em]"
        }`}
        strokeWidth={2.25}
      />
      <span className="sr-only">{NEW_TAB_HINT}</span>
    </a>
  );
}

/** Small supporting line under a primary CTA. */
export function CtaNote({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return <p className={`text-sm font-medium ${tone === "dark" ? "text-mist" : "text-graphite"}`}>{children}</p>;
}
