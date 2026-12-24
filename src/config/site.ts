/**
 * Single source of truth for links and site-level settings.
 *
 * Moving to a different store? Edit STORE_URL below. Every buy button, the
 * sticky mobile bar and the Product JSON-LD read it, and no visible copy
 * names the store, so nothing else needs to change.
 */

/** Where every buy button goes. Currently: the FLARO listing on Amazon India. */
export const STORE_URL = "https://amzn.in/d/0a3T1oXl";

export const site = {
  /**
   * Production origin, no trailing slash. Currently the GitHub Pages address;
   * change it to e.g. "https://www.yourdomain.in" when a custom domain is
   * connected. It feeds the canonical link, og:url, og:image and sitemap.
   */
  siteUrl: "https://cosmeticsflaro-rgb.github.io",

  brand: "FLARO",
  locale: "en_IN",
  lang: "en-IN",

  title: "FLARO Revitalize & Strengthen Shampoo | Beyond the Wash",
  /** ≤160 chars. Wording taken from the content document. */
  description:
    "Meet FLARO Revitalize & Strengthen Shampoo, an everyday cleansing formula featuring Niacinamide, Rice Protein, Squalane and Caffeine. 250 ml. For all hair types.",

  /** Paths are relative to /public. */
  ogImage: "/og-image.jpg",
  ogImageAlt:
    "FLARO Revitalize & Strengthen Shampoo, 250 ml white bottle with a black cap and black FLARO label band.",
  themeColor: "#000000",

  product: {
    name: "FLARO Revitalize & Strengthen Shampoo",
    shortName: "Revitalize & Strengthen Shampoo",
    netVolume: "250 ml",
    mrp: 549,
    currency: "INR",
    mrpLabel: "₹549",
    image: "/images/flaro-revitalize-strengthen-shampoo-250ml.jpg",
    imageWebp: "/images/flaro-revitalize-strengthen-shampoo-250ml.webp",
    imageWidth: 1254,
    imageHeight: 1254,
    /** Tight portrait crop of the same photo (560×1200) for the hero. */
    heroImage: "/images/flaro-revitalize-strengthen-shampoo-250ml-portrait.jpg",
    heroWebp: "/images/flaro-revitalize-strengthen-shampoo-250ml-portrait.webp",
    heroWebp300: "/images/flaro-revitalize-strengthen-shampoo-250ml-portrait-300.webp",
  },

  contact: {
    email: "flarocosmetics@gmail.com",
    phoneDisplay: "+91 9172067107",
    phoneHref: "+919172067107",
    location: "Solapur, Maharashtra, India.",
  },

  /** FLARO's own Instagram page: footer, "Seen on Instagram" and JSON-LD. */
  instagram: {
    handle: "flarocosmetics",
    url: "https://www.instagram.com/flarocosmetics/",
  },

  /** FLARO's Facebook page (it has no username yet, so the address uses its ID): footer and JSON-LD. */
  facebook: {
    url: "https://www.facebook.com/people/FLARO/61592608236746/",
  },
} as const;

/** Screen-reader suffix for every buy link. */
export const NEW_TAB_HINT = "(opens in a new tab)";
