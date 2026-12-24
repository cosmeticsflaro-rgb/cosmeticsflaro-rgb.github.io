import type { Plugin } from "vite";
import { STORE_URL, site } from "../src/config/site.ts";
import { faqs, product } from "../src/content/flaro.ts";

/**
 * Writes <title>, meta description, Open Graph / Twitter tags, canonical and
 * JSON-LD (Product + FAQPage) into the static index.html from
 * src/config/site.ts, so crawlers and link previews get them without JS.
 */
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** JSON for a <script> block: escape "<" so no string can close the tag. */
const jsonLd = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

export function seo(): Plugin {
  const base = site.siteUrl.replace(/\/$/, "");
  const abs = (p: string) => (base ? base + p : p);

  return {
    name: "flaro-seo",
    buildStart() {
      if (!base) {
        this.warn(
          "site.siteUrl is empty in src/config/site.ts: canonical, og:url and the sitemap are omitted, and og:image is relative. Set it to the production domain before launch.",
        );
      }
    },
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const productLd = {
          "@context": "https://schema.org",
          "@type": "Product",
          name: site.product.name,
          brand: { "@type": "Brand", name: site.brand, sameAs: [site.instagram.url, site.facebook.url] },
          image: [abs(site.product.image)],
          description: product.description.join(" "),
          category: "Shampoo",
          size: site.product.netVolume,
          countryOfOrigin: "India",
          offers: {
            "@type": "Offer",
            url: STORE_URL,
            price: site.product.mrp.toFixed(2),
            priceCurrency: site.product.currency,
          },
        };
        const faqLd = {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.link === "store" ? f.a.replace(/:$/, ".") : f.a,
            },
          })),
        };

        const tags = [
          `<title>${esc(site.title)}</title>`,
          `<meta name="description" content="${esc(site.description)}" />`,
          `<meta name="theme-color" content="${site.themeColor}" />`,
          base && `<link rel="canonical" href="${esc(base)}/" />`,
          `<meta property="og:type" content="product" />`,
          `<meta property="og:site_name" content="${esc(site.brand)}" />`,
          `<meta property="og:locale" content="${site.locale}" />`,
          `<meta property="og:title" content="${esc(site.title)}" />`,
          `<meta property="og:description" content="${esc(site.description)}" />`,
          base && `<meta property="og:url" content="${esc(base)}/" />`,
          `<meta property="og:image" content="${esc(abs(site.ogImage))}" />`,
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
          `<meta property="og:image:alt" content="${esc(site.ogImageAlt)}" />`,
          `<meta property="product:price:amount" content="${site.product.mrp}" />`,
          `<meta property="product:price:currency" content="${site.product.currency}" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          `<meta name="twitter:title" content="${esc(site.title)}" />`,
          `<meta name="twitter:description" content="${esc(site.description)}" />`,
          `<meta name="twitter:image" content="${esc(abs(site.ogImage))}" />`,
          jsonLd(productLd),
          jsonLd(faqLd),
        ]
          .filter(Boolean)
          .join("\n    ");

        return html
          .replace("<!--seo-->", tags)
          .replaceAll("__STORE_URL__", esc(STORE_URL))
          .replace('<html lang="en">', `<html lang="${site.lang}">`);
      },
    },
    generateBundle() {
      const robots = ["User-agent: *", "Allow: /", base && `Sitemap: ${base}/sitemap.xml`]
        .filter(Boolean)
        .join("\n");
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots + "\n" });
      if (base) {
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${base}/</loc></url>\n</urlset>\n`,
        });
      }
    },
  };
}
