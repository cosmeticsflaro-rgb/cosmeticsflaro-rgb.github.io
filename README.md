# FLARO website

Single-page product site for **FLARO Revitalize & Strengthen Shampoo (250 ml, MRP ₹549)**. There is no cart or checkout: every buy button opens the store link in a new tab. No visible text names the store, so the link can change with one edit.

Stack: Vite 8 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide icons. The output is a static site (`dist/`) that can be hosted anywhere.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173 (development)
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Where things live

| What | File |
|---|---|
| **Store link** (the only place the buy URL is written) | `src/config/site.ts` → `STORE_URL` |
| Production domain, page title, meta description, price, contact details | `src/config/site.ts` → `site` |
| All page copy | `src/content/flaro.ts` |
| Product gallery list (files, order, alt text) | `src/content/flaro.ts` → `productGallery` |
| Photos | `public/images/` (replace a file using the same name) |
| Colours, fonts, type scale | `src/index.css` (`@theme` block) |
| Page sections | `src/components/*.tsx`, assembled in `src/App.tsx` |
| SEO tags, JSON-LD, robots/sitemap (generated at build) | `plugins/seo.ts` |

Every buy button renders through `src/components/BuyLink.tsx`, which always links to `STORE_URL` with `target="_blank" rel="noopener noreferrer"`. Each button also has a `data-cta` attribute naming its position (`header`, `mobile-menu`, `hero`, `product`, `reviews`, `faq`, `closing`, `footer`, `sticky-bar`), which you can use for click tracking later.

**Changing where people buy** (e.g. your own store or another marketplace): change `STORE_URL` in `src/config/site.ts`, then rebuild. Nothing else needs editing.

## Deploy

The live site is hosted on GitHub Pages: **https://cosmeticsflaro-rgb.github.io/**

Every push to `main` builds and publishes the site automatically (`.github/workflows/deploy.yml`). Progress shows in the repository's **Actions** tab. If a build fails, the previous version stays live.

```bash
git add -A
git commit -m "Describe the change"
git push
```

**Small edits without a computer:** open the file on github.com, choose the pencil icon, edit, and commit. The site republishes by itself.

**Using your own domain:**

1. In the repository, go to Settings → Pages → Custom domain and enter it.
2. Add the DNS records GitHub shows at your domain registrar.
3. Change `siteUrl` in `src/config/site.ts` to the new address and push.

The build output (`dist/`) is plain static files, so it can also be hosted on Vercel, Netlify or cPanel.

## Quality checks run on this build

Checked in headless Chrome at 1440×900, 768×1024, 390×844 and 375×667:

- every block of copy is present and visible (127 strings checked);
- no visible text, alt text or label names the store;
- every buy link (7 on the page, plus the mobile menu and sticky bar) points to `STORE_URL` and opens in a new tab with `rel="noopener noreferrer"`;
- all 7 gallery photos load, via buttons and via swipe, and the gallery keeps its place when the screen is resized or rotated;
- no placeholders remain, there are no broken images or failed requests, and the console shows no errors or warnings;
- no horizontal overflow, and phones render at true device width;
- the FAQ accordion works with Enter / Space / Arrow keys / Home / End;
- the mobile menu closes on Escape and returns focus to its button;
- the sticky bar appears after the hero and hides wherever another buy button is on screen;
- `prefers-reduced-motion` turns off the hero animation;
- `Product` and `FAQPage` JSON-LD are present in the static HTML.

## Photo credits

The three "Directions for use" scenes are based on photos by Karola G on Pexels ([1](https://www.pexels.com/photo/woman-under-shower-5241034/), [2](https://www.pexels.com/photo/woman-washing-her-hair-5241036/), [3](https://www.pexels.com/photo/woman-rinsing-her-hair-5241048/)), used under the [Pexels License](https://www.pexels.com/license/).
