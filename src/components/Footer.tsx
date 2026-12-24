import { forwardRef } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { brand, contact, hero, nav } from "../content/flaro";
import { NEW_TAB_HINT, site } from "../config/site";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { BuyLink } from "./BuyLink";
import { Wordmark } from "./Header";

export const Footer = forwardRef<HTMLElement>(function Footer(_, ref) {
  const c = site.contact;
  return (
    <footer ref={ref} className="border-t border-hairline">
      <div className="shell grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10 lg:py-20">
        <div className="lg:col-span-4">
          <Wordmark className="text-4xl" />
          <p className="mt-5 text-2xl font-extrabold tracking-[-0.01em]">{brand.tagline}</p>
          <p className="mt-3 max-w-[34ch] text-graphite">{brand.promise}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-block py-1.5 text-graphite transition-colors hover:text-label">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="contact" aria-labelledby="contact-title" className="lg:col-span-3">
          <h2 id="contact-title" className="text-base font-semibold">
            {contact.heading}
          </h2>
          <p className="mt-3 text-graphite">{contact.intro}</p>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={`mailto:${c.email}`} className="flex items-center gap-3 break-all font-medium underline decoration-hairline underline-offset-4 hover:decoration-label">
                <Mail aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
                <span className="sr-only">Email: </span>
                {c.email}
              </a>
            </li>
            <li>
              <a href={`tel:${c.phoneHref}`} className="flex items-center gap-3 font-medium underline decoration-hairline underline-offset-4 hover:decoration-label">
                <Phone aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
                <span className="sr-only">Phone: </span>
                {c.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-medium underline decoration-hairline underline-offset-4 hover:decoration-label"
              >
                <InstagramIcon className="size-4 shrink-0" />
                <span className="sr-only">Instagram: </span>
                @{site.instagram.handle}
                <span className="sr-only"> {NEW_TAB_HINT}</span>
              </a>
            </li>
            <li>
              <a
                href={site.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-medium underline decoration-hairline underline-offset-4 hover:decoration-label"
              >
                <FacebookIcon className="size-4 shrink-0" />
                FLARO on Facebook
                <span className="sr-only"> {NEW_TAB_HINT}</span>
              </a>
            </li>
            <li className="flex items-center gap-3 text-graphite">
              <MapPin aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
              <span className="sr-only">Location: </span>
              {c.location}
            </li>
          </ul>
        </section>

        <div className="sm:col-span-2 lg:col-span-3">
          <BuyLink cta="footer" className="w-full sm:w-auto lg:w-full">
            {hero.primaryCta}
          </BuyLink>
        </div>
      </div>
      <div className="border-t border-hairline">
        <p className="shell py-6 text-sm text-graphite">{brand.copyright}</p>
      </div>
    </footer>
  );
});
