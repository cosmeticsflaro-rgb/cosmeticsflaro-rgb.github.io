import { verifiedReviews } from "../content/flaro";
import { site } from "../config/site";
import { BuyLink } from "./BuyLink";

/**
 * No reviews were supplied, so nothing is invented here: the section sends
 * shoppers to the product listing (STORE_URL), where reviews are collected.
 * Add real reviews to `verifiedReviews` in src/content/flaro.ts and they
 * render above the link.
 */
export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="pb-16 lg:pb-28">
      <div className="shell">
        <div className="grid gap-8 bg-lather p-6 sm:p-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:p-14">
          <div className="lg:col-span-7">
            <h2 id="reviews-title" className="display text-[clamp(2rem,4vw,3rem)]">
              Customer reviews
            </h2>
            <p className="measure mt-4 text-graphite sm:text-lg">
              Ratings and reviews for {site.product.name} are on its product listing.
            </p>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <BuyLink cta="reviews" className="w-full sm:w-auto">
              Read customer reviews
            </BuyLink>
          </div>

          {verifiedReviews.length > 0 && (
            <ul className="grid gap-6 border-t border-hairline pt-8 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-3">
              {verifiedReviews.map((r) => (
                <li key={r.quote}>
                  <figure>
                    <blockquote className="display text-xl leading-snug">“{r.quote}”</blockquote>
                    <figcaption className="mt-3 text-sm text-graphite">
                      {r.author}, review on {r.source}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
