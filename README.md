# सुरुची स्पेशल मिसळ हाऊस कॅफे — Website

Official website for **Suruchi Spl Misal House Cafe**, Datta Mandir Road, Wakad, Pune.
Marathi-first (with an English toggle), mobile-first, static site. No build step, so it runs on GitHub Pages as is.

**Live (GitHub Pages):** https://ashokarbad.github.io/SuruchiMisal/

## Features
- Hero, About, Menu, Why Us, Gallery, Reviews and Contact sections, with a sticky navbar
- WhatsApp ordering buttons (menu section and floating button), click-to-call, Google Maps embed and directions, live "open now / closed" status (IST)
- मराठी / English toggle (the choice is remembered)
- SEO: meta and Open Graph tags, `Restaurant` JSON-LD, sitemap, robots.txt
- Self-hosted Devanagari fonts (Mukta and Tiro Devanagari Marathi), WebP images, lazy loading, reduced-motion support

## Editing content (no coding needed)

| What | File |
|---|---|
| Phone, WhatsApp, email, address, hours, Google rating, social links | `assets/js/config.js` |
| Menu items, prices, descriptions, photos | `assets/js/menu-data.js` |
| Customer testimonials (genuine and with permission only) | `assets/js/reviews-data.js` |
| English translations of page text | `assets/js/i18n.js` |

- **Change a price:** edit `price: 90` in `menu-data.js`. Use `price: null` to show "विचारा / Ask".
- **Hide an item:** add `available: false`.
- **Hours or address changed?** Update `config.js` **and** the JSON-LD block at the top of `index.html`.
- **New photos:** export WebP versions into `assets/images/` (for example `vada-pav-400.webp`, `vada-pav-800.webp`), then set `image: "vada-pav", imageWidths: [400, 800]` on the item.

## Structure
```
index.html
assets/
  css/styles.css
  js/config.js  menu-data.js  reviews-data.js  i18n.js  main.js
  images/   (optimized WebP + logo, favicon, og-image)
  fonts/    (self-hosted woff2, OFL licensed)
site.webmanifest  robots.txt  sitemap.xml
```

## Local preview
```
python3 -m http.server 8000
# open http://localhost:8000
```

## Notes
- Menu prices come from the in-store menu board (Dec 2026).
- The logo is used exactly as supplied. Only the white area outside the round badge was made transparent.
- All photos are real photos of the café and its food.

## Google rating bar and live reviews
- A rating bar (★ 4.6 · 580+ reviews on Google) sits at the top of the site and folds away when you scroll.
- **Top Google reviews** load live through Google's official Places API. To switch them on, open `assets/js/config.js` → `google`:
  1. In Google Cloud console, enable **Maps JavaScript API** and **Places API (New)** (billing must be on; Google's monthly free usage covers a small site).
  2. Create an API key. Restrict it to **HTTP referrers** `https://ashokarbad.github.io/*` (plus any custom domain) and to those two APIs.
  3. Paste it into `apiKey`. On first load the browser console prints the Place ID; paste it into `placeId` to skip the lookup.
- `topReviews` (default 3) and `minRating` (default 4) control which reviews show. Reviews load only when the visitor scrolls near the section, aren't stored, and carry Google attribution plus links to the reviewer and to all reviews.
- Without a key the site shows the rating card and a "read reviews on Google" link, as before.
