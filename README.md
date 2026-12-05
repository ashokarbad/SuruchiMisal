# सुरुची स्पेशल मिसळ हाऊस कॅफे — Website

Cinematic, mobile-first website for **Suruchi Spl Misal House Cafe**, Datta Mandir Road, Wakad, Pune.
Marathi first, with an English toggle. Static HTML, CSS and vanilla JS with no build step, ready for GitHub Pages.

**Live:** https://ashokarbad.github.io/SuruchiMisal/

## Folder tree
```
index.html              one page, 12 sections, one <h1>, JSON-LD Restaurant schema
css/style.css           all styles (palette: chilli maroon, tarri red, turmeric, coriander, steel, off-white)
js/config.js            CONFIG: address, phone, WhatsApp, hours, links, hero slides. Blank = hidden
js/menu-data.js         MENU: categories, items, prices, veg/jain/spice tags, "Build your misal" options
js/i18n.js              English strings + runtime strings (Marathi lives in index.html)
js/main.js              slider engine, menu search, scroll story, tikhat-meter, configurator, hours
assets/img/             WebP images (real café photos), logo, favicon, OG image
assets/fonts/           self-hosted Mukta, Tiro Devanagari Marathi, Anton (OFL)
assets/vendor/          GSAP 3.12.5 + ScrollTrigger (fallback if cdnjs is unreachable)
site.webmanifest  robots.txt  sitemap.xml  .nojekyll
```

## Sections
1. Navbar: transparent over the hero, solid on scroll. On mobile, a hamburger plus a sticky Call, WhatsApp and Directions bar
2. Hero: 3-layer cinematic slider (plate, giant word, floating ingredients) for Misal Pav, Vada Sample and Batata Bhaji
3. Quick info: live open/closed status (IST), address and directions, call, WhatsApp, Google rating. Zomato/Swiggy appear once you add their URLs
4. Menu: framed "menu book", category tabs, live search, veg mark and chilli tags
5. Anatomy of a misal: the plate builds itself layer by layer as you scroll (pinned on desktop, stacked on mobile)
6. Tikhat-meter: the gauge fills and the background warms through 4 spice stages
7. Build your misal: dish, spice, extra pav, add-ons, quantity, name and pickup time, then sent as a full WhatsApp order with the total
8. Stats: hidden until `realStats` has owner-confirmed numbers
9. Our story, with 3 real photos
10. Reviews: hidden until `realReviews` has genuine, permitted reviews
11. Visit: weekly hours (today highlighted), address, an illustrated map card linking to Google Maps
12. Footer

## Editing
| What | Where |
|---|---|
| Phone, WhatsApp, email, address, hours, Zomato/Swiggy/Instagram links, Google rating | `js/config.js` |
| Prices, dishes, spice levels, veg/Jain tags | `js/menu-data.js` |
| Hero slides (dish, colours, floating ingredients) | `CONFIG.signature` in `js/config.js` |
| English wording | `js/i18n.js` |

Leaving a link or list empty hides that block. If you change the address, phone or hours, also update the JSON-LD block in `index.html`.

## Run locally
```
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish on GitHub Pages
1. Push to `main` (already done).
2. On GitHub, open the repo, then **Settings → Pages**.
3. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then **Save**.
4. After about a minute the site is live at https://ashokarbad.github.io/SuruchiMisal/

## Quality checks (5 Dec 2026)
- Lighthouse mobile: Performance 98, Accessibility 100, Best Practices 96, SEO 100
- First load about 0.8 MB, every image under 200 KB, LCP about 1.7 s (simulated mobile)
- Works with GSAP blocked: content visible, slider buttons swap instantly
- Slider stress test (fast clicks, arrow keys, backwards): every slide returns to its correct layout
- No em dashes in visible copy, no invented stats or reviews
