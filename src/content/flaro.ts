/**
 * All brand copy, verbatim from FLARO_Final_Website_Content_Ready_to_Copy.docx.
 * Section refs ([C-xx]) match docs/content-inventory.md.
 *
 * Casing is adjusted for display where the .docx used an all-caps heading
 * style (e.g. "KEY ACTIVES" → "Key actives"). Wording is unchanged.
 * Pure data only: this file is also imported by vite.config.ts to build the
 * JSON-LD, so keep it free of JSX and browser APIs.
 */

export const brand = {
  wordmark: "FLARO",
  tagline: "BEYOND THE WASH.",
  promise: "Scalp-first thinking. Ingredient-led formulations. Care from root to strand.",
  copyright: "© FLARO. All rights reserved.",
} as const;

/** [C-01] Hero */
export const hero = {
  heading: "BEYOND THE WASH.",
  promise: brand.promise,
  subheading: "Good haircare begins at the roots.",
  body: [
    "Meet FLARO Revitalize & Strengthen Shampoo — an everyday cleansing formula featuring Niacinamide, Rice Protein, Squalane and Caffeine.",
    "Thoughtfully presented around a scalp-first approach to haircare and care from root to strand.",
  ],
  primaryCta: "Shop FLARO",
  secondaryCta: "Discover the formula",
  fineprint: "250 ml · For all hair types.",
} as const;

/** [C-02] / [C-09] Brand point of view */
export const about = {
  /** First sentence of the .docx paragraph, set as the statement. */
  statement: "Haircare is more than the moment you wash your hair.",
  /** Remainder of the same paragraph, verbatim. */
  statementContinued:
    "It is the ingredients you choose, the routine you follow and the way you care for your scalp and strands.",
  body: "FLARO brings a scalp-first point of view to everyday haircare, with ingredient-led formulations and a focus on care from root to strand.",
  closer: "Because great haircare starts with scalp care.",
  promise: brand.promise,
} as const;

/** [C-03] Product spotlight + [C-04] Our Product */
export const product = {
  sectionHeading: "Meet Your Everyday Haircare Essential.",
  name: "FLARO Revitalize & Strengthen Shampoo",
  intro:
    "An everyday cleansing formula featuring four highlighted ingredients: Niacinamide (Vitamin B3), Hydrolyzed Rice Protein, Squalane and Caffeine.",
  description: [
    "A nourishing shampoo formulated with caffeine, rice protein, squalane and niacinamide to support healthier, stronger and more hydrated hair.",
    "This gentle formula helps energize the scalp, improve hair texture and maintain moisture balance without weighing hair down.",
  ],
  keyActivesLabel: "Key actives",
  keyActives: ["Niacinamide", "Rice Protein", "Squalane", "Caffeine"],
  mrp: "MRP ₹549 (inclusive of all taxes)",
  netVolume: "Net Volume: 250 ml",
  buyCta: "Buy FLARO",
} as const;

/** [C-03] / [C-08] Attributes, as printed on the pack. */
export const attributes = [
  { id: "vegan", label: "Vegan" },
  { id: "sulfate-free", label: "Sulfate-Free" },
  { id: "paraben-free", label: "Paraben-Free" },
  { id: "all-hair-types", label: "For All Hair Types" },
  { id: "volume", label: "250 ml" },
] as const;

export type AttributeId = (typeof attributes)[number]["id"];

/** [C-06] Directions for use, split into its own sentences. */
export const directions = {
  heading: "Directions for use",
  full: "Apply to wet hair and scalp. Gently massage to create a lather. Rinse thoroughly. Repeat if necessary. For best results, use regularly.",
  /**
   * Client change: the visual steps follow the client's "How to use" image
   * (source-media/Usage_Method.jpeg), cropped into one photo per step. The
   * .docx wording above stays in the product accordion and the FAQ.
   */
  steps: [
    {
      name: "Pour",
      text: "Take a coin-sized amount.",
      image: "how-to-1-pour.jpg",
      alt: "A hand pours FLARO Revitalize & Strengthen Shampoo from the bottle into the other palm.",
    },
    {
      name: "Massage",
      text: "Gently massage onto wet scalp.",
      image: "how-to-2-massage.jpg",
      alt: "Fingertips work shampoo lather into wet hair at the scalp, with a FLARO bottle on the shelf beside them.",
    },
    {
      name: "Rinse",
      text: "Rinse thoroughly with clean water.",
      image: "how-to-3-rinse.jpg",
      alt: "A man rinses shampoo from his hair under the shower, eyes closed, with a FLARO bottle on the ledge behind him.",
    },
  ],
  note: "For best results, use regularly.",
} as const;

/**
 * Client-supplied Instagram creator videos (promotional collaborations).
 * Videos and English captions are in public/videos, posters in public/images.
 * Captions were transcribed from the audio and checked against the text shown
 * in each video. `onScreenCaptions` marks videos that already show their
 * speech as text, so the caption track starts switched off for those.
 */
export const creatorVideos = {
  heading: "Seen on Instagram",
  intro: "Creators try FLARO Revitalize & Strengthen Shampoo in their own hair routines.",
  disclosure: "These videos are promotional collaborations with the creators shown.",
  items: [
    {
      handle: "preetifalkechoreography",
      slug: "preetifalkechoreography",
      seconds: 38,
      summary: "Tries it on wash day.",
      onScreenCaptions: false,
    },
    {
      handle: "dhruviparmr",
      slug: "dhruviparmr",
      seconds: 28,
      summary: "Explains the four key ingredients.",
      onScreenCaptions: true,
    },
    {
      handle: "riva.tanwar",
      slug: "riva-tanwar",
      seconds: 28,
      summary: "For hair that feels limp.",
      onScreenCaptions: true,
    },
    {
      handle: "ca_nandinijagtani_",
      slug: "ca-nandinijagtani",
      seconds: 37,
      summary: "On chemically treated hair.",
      onScreenCaptions: true,
    },
    {
      handle: "palak_middhaa",
      slug: "palak-middhaa",
      seconds: 36,
      summary: "Adds it to her routine.",
      onScreenCaptions: true,
    },
  ],
} as const;

/** [C-07] Full ingredient list. */
export const ingredientList =
  "Aqua (Water), Sodium Cocoyl Isethionate, Decyl Glucoside, Cocamidopropyl Hydroxysultaine, Cocamidopropyl Betaine, Lauryl Glucoside, PEG-120 Methyl Glucose Dioleate, Polyquaternium-10, Guar Hydroxypropyltrimonium Chloride, Hydrolyzed Rice Protein, Panthenol (Pro-Vitamin B5), Niacinamide (Vitamin B3), Caffeine, Aloe Barbadensis Leaf Extract (Aloe Vera), Camellia Sinensis Leaf Extract (Green Tea), Rosmarinus Officinalis Leaf Extract (Rosemary), Eclipta Alba Extract (Bhringraj), Argania Spinosa Kernel Oil (Argan Oil), Squalane (Plant Derived), Glycerin, Hydroxyethylcellulose (HEC), Essential Oil Blend, Preservative (e.g., Sodium Benzoate & Potassium Sorbate), Citric Acid Solution.";

/** [C-10] / [C-05] Key ingredients. */
export const keyIngredients = {
  heading: "Four Key Ingredients. One Thoughtful Formula.",
  items: [
    {
      id: "niacinamide",
      name: "Niacinamide (Vitamin B3)",
      benefit: "Supports scalp health and improves overall hair texture.",
    },
    {
      id: "rice-protein",
      name: "Rice Protein",
      benefit: "Strengthens hair strands and improves volume.",
    },
    {
      id: "squalane",
      name: "Squalane",
      benefit: "Provides lightweight hydration and smoothness.",
    },
    {
      id: "caffeine",
      name: "Caffeine",
      benefit: "Helps stimulate the scalp and support healthy-looking hair.",
    },
  ],
  alsoIncludedHeading: "Also included in the formula",
  alsoIncluded: [
    "Panthenol (Pro-Vitamin B5)",
    "Aloe Vera Extract",
    "Green Tea Extract",
    "Rosemary Extract",
    "Bhringraj Extract",
    "Argan Oil",
    "Glycerin",
  ],
} as const;

export type IngredientId = (typeof keyIngredients.items)[number]["id"];

/**
 * [C-11] FAQs. `link: "store"` appends a buy link to the answer.
 * Client change: the store is not named on the site (it was "the FLARO
 * Amazon India product listing" in the .docx), so the link can change later.
 */
export const faqs: ReadonlyArray<{ q: string; a: string; link?: "store" }> = [
  {
    q: "What is FLARO Revitalize & Strengthen Shampoo?",
    a: "It is a shampoo formulated with caffeine, rice protein, squalane and niacinamide.",
  },
  {
    q: "Which hair types is the shampoo suitable for?",
    a: "The product is labelled for all hair types.",
  },
  { q: "What are the key actives?", a: "Niacinamide, Rice Protein, Squalane and Caffeine." },
  { q: "Is FLARO shampoo vegan?", a: "Yes. The product packaging identifies it as vegan." },
  {
    q: "Is FLARO shampoo sulfate-free?",
    a: "Yes. The product packaging identifies it as sulfate-free.",
  },
  {
    q: "Is FLARO shampoo paraben-free?",
    a: "Yes. The product packaging identifies it as paraben-free.",
  },
  {
    q: "How do I use FLARO shampoo?",
    a: "Apply to wet hair and scalp. Gently massage to create a lather. Rinse thoroughly. Repeat if necessary. For best results, use regularly.",
  },
  { q: "What is the net quantity?", a: "250 ml." },
  {
    q: "What is the MRP?",
    a: "₹549, inclusive of all taxes, as printed on the product packaging.",
  },
  {
    q: "Where can I buy FLARO shampoo?",
    a: "FLARO Revitalize & Strengthen Shampoo is available through the official FLARO product listing:",
    link: "store",
  },
  {
    q: "How should I store the shampoo?",
    a: "Store in a cool, dry place away from direct sunlight.",
  },
  {
    q: "What precautions should I take?",
    a: "Avoid contact with eyes. If irritation occurs, discontinue use. Keep out of reach of children. For external use only.",
  },
  {
    q: "What is the shelf life?",
    a: "Best before 36 months from the date of manufacture, as stated on the product packaging.",
  },
];

/** [C-12] Product information table, verbatim. */
export const productInformation: ReadonlyArray<readonly [string, string]> = [
  ["Product Name", "FLARO Revitalize & Strengthen Shampoo"],
  ["Net Volume", "250 ml"],
  ["MRP", "₹549 (inclusive of all taxes)"],
  ["USP per ml", "₹2.1 (inclusive of all taxes), as printed on label"],
  ["Suitable For", "All Hair Types"],
  ["Attributes", "Vegan | Sulfate-Free | Paraben-Free"],
  ["Country", "India"],
  ["Manufacturing Licence No.", "GC/228-A"],
  ["Shelf Life", "Best Before 36 Months from the date of manufacture"],
  ["Storage", "Store in a cool, dry place away from direct sunlight."],
  [
    "Caution",
    "Avoid contact with eyes. If irritation occurs, discontinue use. Keep out of reach of children.",
  ],
  ["Use", "For external use only."],
];

/** [C-13] / [C-14] */
export const marketedBy = {
  heading: "Marketed by",
  lines: [
    "Flarocosmetics",
    "Kumate Tanda, North Solapur",
    "Solapur Road / Street",
    "Near to Kumate Tanda Road",
    "Solapur, Maharashtra – 413224",
    "Customer Care: +91 9172067107",
    "Email: flarocosmetics@gmail.com",
  ],
} as const;

export const manufacturedBy = {
  heading: "Manufactured by",
  lines: [
    "GREENLEAF COSMECEUTICS",
    "51–52, Silver Industrial Estate",
    "Changodar, Ahmedabad",
    "Gujarat – 382213, India",
  ],
} as const;

/** [C-15] */
export const contact = {
  heading: "Contact FLARO",
  intro: "Have a question about FLARO Revitalize & Strengthen Shampoo? Get in touch with us.",
} as const;

/**
 * No reviews were supplied in the content document, so none are shown.
 * Add real, verified customer reviews here (with permission to quote them)
 * and the Reviews section will render them above the reviews link.
 */
export const verifiedReviews: ReadonlyArray<{
  quote: string;
  author: string;
  source: string;
}> = [];

/** Site navigation. Labels from the .docx footer, plus "Reviews" from the mockup. */
export const nav = [
  { href: "#home", label: "Home" },
  { href: "#product", label: "Our Product" },
  { href: "#ingredients", label: "Ingredients" },
  { href: "#about", label: "About Us" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faqs", label: "FAQs" },
  { href: "#contact", label: "Contact" },
] as const;

/**
 * Product gallery, in display order. Files live in public/images; each one
 * appears only if its file exists. `thumb` is a small WebP for the strip.
 * The listing images contain text, so their alt text repeats that text.
 * Images 2–7 were supplied by FLARO (marketplace listing creatives).
 */
export const productGallery: ReadonlyArray<{ file: string; webp: string; thumb: string; width: number; height: number; alt: string }> = [
  {
    file: "flaro-revitalize-strengthen-shampoo-250ml.jpg",
    webp: "flaro-revitalize-strengthen-shampoo-250ml.webp",
    thumb: "flaro-revitalize-strengthen-shampoo-250ml-sq-thumb.webp",
    width: 1254,
    height: 1254,
    alt: "FLARO Revitalize & Strengthen Shampoo, 250 ml bottle, front view.",
  },
  {
    file: "gallery-lifestyle.jpg",
    webp: "gallery-lifestyle.webp",
    thumb: "gallery-lifestyle-thumb.webp",
    width: 1083,
    height: 1452,
    alt: "FLARO Revitalize & Strengthen Shampoo bottle on a white background with a green leaf and a smooth grey stone.",
  },
  {
    file: "gallery-key-actives.jpg",
    webp: "gallery-key-actives.webp",
    thumb: "gallery-key-actives-thumb.webp",
    width: 1254,
    height: 1254,
    alt: "Real care. Stronger every day. Clean ingredients that work deep, so your hair can shine. Niacinamide: nourishes the scalp and strengthens hair from within. Rice Protein: rebuilds and fortifies strands for smoother, healthier hair. Squalane: locks in moisture and reduces dryness for lasting softness. Caffeine: energizes the scalp and supports healthy hair growth. Vegan, sulfate free, paraben free. Clean ingredients. Powerful results.",
  },
  {
    file: "gallery-benefits.jpg",
    webp: "gallery-benefits.webp",
    thumb: "gallery-benefits-thumb.webp",
    width: 1254,
    height: 1254,
    alt: "Real care. Total control. Advanced care that fights frizz, damage and oil for stronger, healthier hair. Anti-frizz: smooths flyaways for frizz-free hair. Damage control: repairs and strengthens damaged hair from within. Oil control: balances scalp oil for a fresh, clean feel. Nourish and protect: nourishes deeply and protects hair from daily stress.",
  },
  {
    file: "gallery-comparison.jpg",
    webp: "gallery-comparison.webp",
    thumb: "gallery-comparison-thumb.webp",
    width: 1254,
    height: 1254,
    alt: "Stronger hair. Smarter care. Comparison of FLARO Revitalize & Strengthen Shampoo with regular shampoos on: sulfate and paraben free, scalp barrier safe, anti-breakage formula, natural shine and softness, perfectly pH-balanced.",
  },
  {
    file: "gallery-before-after.jpg",
    webp: "gallery-before-after.webp",
    thumb: "gallery-before-after-thumb.webp",
    width: 1254,
    height: 1151,
    alt: "See the difference. Feel the care. Before and after views of long dark hair: frizzy before, smooth and glossy after.",
  },
  {
    file: "gallery-survey.jpg",
    webp: "gallery-survey.webp",
    thumb: "gallery-survey-thumb.webp",
    width: 1254,
    height: 1254,
    alt: "FLARO shampoo bottle held between two hands. Based on a feedback survey of 30 users after 4 weeks of regular use, 27 reported their hair felt stronger and smoother.",
  },
];
