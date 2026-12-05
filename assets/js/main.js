/* Suruchi Spl Misal House Cafe — site behaviour
 * Reads: SURUCHI_CONFIG, SURUCHI_MENU, SURUCHI_REVIEWS, SURUCHI_I18N
 * Optional: live Google reviews via the Maps JavaScript API (Places), when CONFIG.google.apiKey is set
 */
(function () {
  "use strict";

  const CFG = window.SURUCHI_CONFIG;
  const MENU = window.SURUCHI_MENU;
  const REVIEWS = window.SURUCHI_REVIEWS || [];
  const I18N = window.SURUCHI_I18N;
  const IMG_DIR = "assets/images/";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- storage (best effort) ----------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  let lang = store.get("suruchi-lang") === "en" ? "en" : "mr";
  let activeTab = "all";

  // ---------- helpers ----------
  const DEVA = "०१२३४५६७८९";
  const num = (n) => (lang === "mr" ? String(n).replace(/\d/g, (d) => DEVA[d]) : String(n));
  const ui = () => I18N.ui[lang];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (p) => (p == null ? ui().ask : MENU.currency + num(p));
  const t = (obj) => (obj && typeof obj === "object" ? obj[lang] || obj.mr : obj);

  const allItems = () => MENU.categories.flatMap((c) => c.items.filter((i) => i.available !== false));
  const itemById = (id) => allItems().find((i) => i.id === id);
  const name = (i) => (lang === "en" ? i.en : i.mr);
  const desc = (i) => (lang === "en" ? i.descEn : i.descMr) || "";

  const waLink = (text) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`;

  // ---------- config bindings ----------
  function applyConfig() {
    const g = CFG.google;
    const values = {
      hours: t(CFG.hours),
      address: t(CFG.address),
      landmark: t(CFG.address.landmark),
      phoneDisplay: CFG.phoneDisplay,
      email: CFG.email,
      tagline: t(CFG.tagline),
      rating: num(g.rating.toFixed(1)),
      ratingStar: num(g.rating.toFixed(1)) + "★",
      ratingNumber: num(g.rating.toFixed(1)),
      ratingLabel: ui().ratingLabel(num(g.reviewCount)),
      ratingSub: ui().ratingSub(num(g.reviewCount)),
      reviewCount: ui().reviewCount(num(g.reviewCount))
    };
    $$("[data-config]").forEach((el) => {
      const v = values[el.dataset.config];
      if (v != null) el.textContent = v;
    });

    const hrefs = {
      tel: `tel:${CFG.phone}`,
      mail: `mailto:${CFG.email}`,
      place: CFG.map.placeUrl,
      directions: CFG.map.directionsUrl,
      "whatsapp-order": waLink(ui().waGeneric),
      swiggy: (CFG.delivery || {}).swiggy,
      zomato: (CFG.delivery || {}).zomato
    };
    // delivery-app buttons only when a real link is configured
    $$("[data-href='swiggy'], [data-href='zomato']").forEach((el) => { el.hidden = !hrefs[el.dataset.href]; });
    $$("[data-href]").forEach((el) => {
      const v = hrefs[el.dataset.href];
      if (v) el.href = v;
    });

    const map = $('[data-config-src="mapEmbed"]');
    if (map && map.getAttribute("src") !== CFG.map.embedUrl) map.src = CFG.map.embedUrl;

    const socials = [
      ["instagram", "Instagram"],
      ["facebook", "Facebook"]
    ].filter(([k]) => CFG.social[k]);
    $$("[data-socials]").forEach((box) => {
      box.innerHTML = socials
        .map(([k, label]) => `<a href="${esc(CFG.social[k])}" target="_blank" rel="noopener" aria-label="${label}"><svg class="icon"><use href="#i-${k}"/></svg><span>${label}</span></a>`)
        .join("");
    });

    $$("[data-price-of]").forEach((el) => {
      const i = itemById(el.dataset.priceOf);
      if (i) el.textContent = money(i.price);
    });

    // stars (reviews card + top bar)
    const full = Math.round(g.rating * 2) / 2;
    const starRow = [1, 2, 3, 4, 5]
      .map((n) => {
        const cls = full >= n ? "full" : full >= n - 0.5 ? "half" : "";
        return `<svg class="icon star ${cls}"><use href="#i-star"/></svg>`;
      })
      .join("");
    $$("#rating-stars, #tb-stars").forEach((el) => { el.innerHTML = starRow; });
    const tb = $(".topbar");
    if (tb) tb.setAttribute("aria-label", ui().topbarAria(num(g.rating.toFixed(1)), num(g.reviewCount)));
  }

  // ---------- language ----------
  const originals = { html: new Map(), alt: new Map(), aria: new Map(), ph: new Map() };
  function captureOriginals() {
    $$("[data-i18n]").forEach((el) => originals.html.set(el, el.innerHTML));
    $$("[data-i18n-alt]").forEach((el) => originals.alt.set(el, el.alt));
    $$("[data-i18n-aria]").forEach((el) => originals.aria.set(el, el.getAttribute("aria-label")));
    $$("[data-i18n-placeholder]").forEach((el) => originals.ph.set(el, el.placeholder));
  }

  const TITLES = {
    mr: document.title,
    en: "Suruchi Spl Misal House Cafe, Wakad Pune | Authentic Maharashtrian Misal"
  };

  function applyLang() {
    const en = I18N.en;
    const isEn = lang === "en";
    originals.html.forEach((mr, el) => { el.innerHTML = isEn && en[el.dataset.i18n] != null ? en[el.dataset.i18n] : mr; });
    originals.alt.forEach((mr, el) => { el.alt = isEn && en[el.dataset.i18nAlt] ? en[el.dataset.i18nAlt] : mr; });
    originals.aria.forEach((mr, el) => { el.setAttribute("aria-label", isEn && en[el.dataset.i18nAria] ? en[el.dataset.i18nAria] : mr); });
    originals.ph.forEach((mr, el) => { el.placeholder = isEn && en[el.dataset.i18nPlaceholder] ? en[el.dataset.i18nPlaceholder] : mr; });

    document.documentElement.lang = isEn ? "en" : "mr";
    document.title = TITLES[lang];
    const btn = $("#lang-toggle");
    btn.textContent = ui().langBtn;
    btn.setAttribute("aria-label", ui().langAria);
    syncNavToggleLabel();

    applyConfig();
    renderMenu();
    renderReviews();
    renderInsights();
    renderGoogleReviews();
    updateOpenStatus();
  }

  // ---------- menu ----------
  function tagsHTML(i) {
    let h = "";
    if (i.signature) h += `<span class="tag tag-sig">${esc(ui().signature)}</span>`;
    if (i.spicy) h += `<span class="tag tag-hot"><svg class="icon"><use href="#i-flame"/></svg>${esc(ui().spicy)}</span>`;
    return h;
  }

  function renderMenu() {
    // Featured photo cards
    const featured = allItems().filter((i) => i.featured && i.image);
    $("#featured-grid").innerHTML = featured
      .map((i) => {
        const widths = i.imageWidths || [];
        const srcset = widths.map((w) => `${IMG_DIR}${i.image}-${w}.webp ${w}w`).join(", ");
        const src = `${IMG_DIR}${i.image}-${widths[widths.length - 1]}.webp`;
        return `<article class="f-card reveal is-visible">
          <div class="f-media">
            <img src="${src}" srcset="${srcset}" sizes="(min-width: 960px) 30vw, (min-width: 600px) 45vw, 90vw" loading="lazy" decoding="async" alt="${esc(name(i))}">
            <div class="f-tags">${tagsHTML(i)}</div>
          </div>
          <div class="f-body">
            <div class="f-top"><h4>${esc(name(i))}</h4><span class="price">${money(i.price)}</span></div>
            <p>${esc(desc(i))}</p>
          </div>
        </article>`;
      })
      .join("");

    // Tabs
    const tabs = [{ id: "all", label: ui().all }].concat(MENU.categories.map((c) => ({ id: c.id, label: t(c) })));
    $("#menu-tabs").innerHTML = tabs
      .map((tb) => `<button type="button" role="tab" id="tab-${tb.id}" aria-controls="menu-list" aria-selected="${tb.id === activeTab}" data-tab="${tb.id}">${esc(tb.label)}</button>`)
      .join("");

    // List — one framed "menu book"; each category is a full-width section
    const cats = MENU.categories.filter((c) => activeTab === "all" || c.id === activeTab);
    const list = $("#menu-list");
    list.setAttribute("aria-labelledby", `tab-${activeTab}`);
    const sections = cats
      .map((c) => {
        const items = c.items.filter((i) => i.available !== false);
        if (!items.length) return "";
        return `<section class="m-group" aria-label="${esc(t(c))}">
          <header class="m-group-head"><h3>${esc(t(c))}</h3></header>
          <ul class="m-items">${items
            .map(
              (i) => `<li class="m-item${i.signature ? " is-signature" : ""}">
                <div class="m-line">
                  <span class="m-name">${esc(name(i))}${i.spicy ? `<svg class="icon m-hot" role="img" aria-label="${esc(ui().spicy)}"><use href="#i-flame"/></svg>` : ""}${i.signature ? `<span class="m-sig">${esc(ui().signature)}</span>` : ""}</span>
                  <span class="m-dots" aria-hidden="true"></span>
                  <span class="m-price">${money(i.price)}</span>
                </div>
                <p class="m-desc">${esc(desc(i))}</p>
              </li>`
            )
            .join("")}</ul>
        </section>`;
      })
      .join("");
    list.innerHTML = `<div class="menu-book">
        <span class="mb-gem mb-gem-top" aria-hidden="true"></span>
        ${sections}
        <footer class="mb-foot">
          <p class="mb-parcel"><svg class="icon"><use href="#i-parcel"/></svg>${esc(ui().parcel)}</p>
          <p class="mb-note">${esc(ui().priceNote)}</p>
        </footer>
        <span class="mb-gem mb-gem-bottom" aria-hidden="true"></span>
      </div>`;
  }

  // ---------- reviews ----------
  // Shared review card (manual reviews and live Google reviews)
  function rvCardHTML(r, k, prefix) {
    const rating = Math.max(0, Math.min(5, Math.round(r.rating || 0)));
    const stars = Array.from({ length: 5 }, (_, n) => `<svg class="icon star ${n < rating ? "full" : ""}"><use href="#i-star"/></svg>`).join("");
    const nm = r.name || "";
    const nameHTML = r.uri ? `<a href="${esc(r.uri)}" target="_blank" rel="noopener">${esc(nm)}</a>` : esc(nm);
    const avatar = r.photo
      ? `<img class="rv-avatar" src="${esc(r.photo)}" alt="" width="52" height="52" loading="lazy" referrerpolicy="no-referrer">`
      : `<span class="rv-avatar" aria-hidden="true">${esc(nm.trim().charAt(0).toUpperCase() || "G")}</span>`;
    const id = `${prefix}-${k}`;
    return `<figure class="rv-card">
      <div class="stars" role="img" aria-label="${esc(ui().starsAria(num(rating)))}">${stars}</div>
      <blockquote class="rv-text" id="${id}">“${esc(r.text)}”</blockquote>
      <button type="button" class="rv-more" aria-expanded="false" aria-controls="${id}" hidden>${esc(ui().readMore)}</button>
      <figcaption class="rv-foot">${avatar}<span><strong>${nameHTML}</strong><small>${esc(r.source || "Google")}${r.date ? ` · ${esc(r.date)}` : ""}</small></span></figcaption>
    </figure>`;
  }
  function wireReadMore(root) {
    $$(".rv-card", root).forEach((card) => {
      const tx = $(".rv-text", card), btn = $(".rv-more", card);
      btn.hidden = !(tx.scrollHeight > tx.clientHeight + 4);
      btn.onclick = () => {
        const open = card.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
        btn.textContent = open ? ui().readLess : ui().readMore;
      };
    });
  }
  function renderReviews() {
    const box = $("#testimonials");
    const list = REVIEWS.filter((r) => r && r.name && r.text);
    box.hidden = list.length === 0;
    if (!list.length) return;
    box.innerHTML = list.map((r, k) => rvCardHTML({ ...r, text: t(r.text), date: t(r.date) }, k, "rv")).join("");
    requestAnimationFrame(() => { wireReadMore(box); updateRvNav(); });
  }
  // prev/next arrows for the review row, shown only when it overflows
  function updateRvNav() {
    const row = $("#testimonials"), nav = $("#rv-nav");
    if (!row || !nav) return;
    const over = !row.hidden && row.scrollWidth > row.clientWidth + 4;
    nav.hidden = !over;
    if (!over) return;
    const [prev, next] = $$(".rv-btn", nav);
    prev.disabled = row.scrollLeft <= 4;
    next.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
  }
  function initRvNav() {
    const row = $("#testimonials"), nav = $("#rv-nav");
    if (!row || !nav) return;
    nav.addEventListener("click", (e) => {
      const b = e.target.closest(".rv-btn"); if (!b) return;
      const card = $(".rv-card", row);
      const step = card ? card.getBoundingClientRect().width + 18 : row.clientWidth * 0.8;
      row.scrollBy({ left: step * Number(b.dataset.dir), behavior: reduceMotion ? "auto" : "smooth" });
    });
    row.addEventListener("scroll", updateRvNav, { passive: true });
    window.addEventListener("resize", updateRvNav);
  }


  // ---------- Google rating insights (breakdown, topics, summary) ----------
  function renderInsights() {
    const g = CFG.google || {};
    const box = $("#g-insights");
    box.hidden = !(g.highlights || []).length;
    if (box.hidden) return;
    $("#gi-highlights").innerHTML = g.highlights.map((h) => {
      const c = h[lang] || h.mr;
      return `<li><span class="gi-ic"><svg class="icon"><use href="#i-${esc(h.icon)}"/></svg></span><div><strong>${esc(c.t)}</strong><p>${esc(c.d)}</p></div></li>`;
    }).join("");
    $("#gi-note").innerHTML = `${esc(ui().giNote(t(g.checkedOn) || ""))} <a href="${esc(g.placeUrl || CFG.map.placeUrl)}" target="_blank" rel="noopener">${esc(ui().giReadAll)}</a>`;
  }

  // ---------- live Google reviews (Places API, official) ----------
  let gReviews = null; // cached for this page view only (Google terms: no persistent caching)
  function starsHTML(n) {
    return Array.from({ length: 5 }, (_, k) => `<svg class="icon star ${k < n ? "full" : ""}"><use href="#i-star"/></svg>`).join("");
  }
  function renderGoogleReviews() {
    const wrap = $("#g-reviews");
    if (!wrap || !gReviews || !gReviews.length) return;
    const g = CFG.google;
    const fmt = new Intl.DateTimeFormat(lang === "mr" ? "mr-IN" : "en-IN", { month: "long", year: "numeric" });
    $("#g-grid").innerHTML = gReviews.map((r, k) => {
      const a = r.authorAttribution || {};
      return rvCardHTML({
        name: a.displayName, uri: a.uri, photo: a.photoURI, rating: r.rating,
        text: r.originalText || r.text || "", source: "Google",
        date: r.publishTime ? fmt.format(new Date(r.publishTime)) : (r.relativePublishTimeDescription || "")
      }, k, "g");
    }).join("");
    wrap.hidden = false;
    requestAnimationFrame(() => wireReadMore(wrap));
    if (g.placeUrl) $$("#g-reviews [data-href='place']").forEach((x) => { x.href = g.placeUrl; });
  }
  function loadMapsApi(key) {
    return new Promise((resolve, reject) => {
      if (window.google && window.google.maps && window.google.maps.importLibrary) return resolve();
      window.__suruchiMapsReady = () => resolve();
      const s = document.createElement("script");
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&loading=async&callback=__suruchiMapsReady`;
      s.async = true;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  async function fetchGoogleReviews() {
    const g = CFG.google;
    await loadMapsApi(g.apiKey);
    const { Place } = await google.maps.importLibrary("places");
    let id = g.placeId;
    if (!id) {
      const res = await Place.searchByText({ textQuery: g.searchQuery, fields: ["id"], locationBias: { lat: CFG.map.lat, lng: CFG.map.lng }, maxResultCount: 1 });
      id = res && res.places && res.places[0] && res.places[0].id;
      if (!id) throw new Error("place not found");
      console.info("[Suruchi] Google Place ID (paste into config.js → google.placeId):", id);
    }
    const place = new Place({ id, requestedLanguage: lang === "mr" ? "mr" : "en" });
    await place.fetchFields({ fields: ["rating", "userRatingCount", "reviews", "googleMapsURI"] });
    if (place.rating) g.rating = place.rating;
    if (place.userRatingCount) g.reviewCount = place.userRatingCount;
    if (place.googleMapsURI) g.placeUrl = place.googleMapsURI;
    const min = g.minRating || 1;
    gReviews = (place.reviews || [])
      .filter((r) => (r.rating || 0) >= min && (r.originalText || r.text))
      .sort((a, b) => (b.rating || 0) - (a.rating || 0) || new Date(b.publishTime || 0) - new Date(a.publishTime || 0))
      .slice(0, g.topReviews || 3);
    applyConfig();
    renderGoogleReviews();
  }
  function initGoogleReviews() {
    if (!CFG.google || !CFG.google.apiKey) return; // no key → rating card + link only
    const sec = $("#reviews");
    const go = () => fetchGoogleReviews().catch((e) => console.warn("[Suruchi] Google reviews unavailable:", e && e.message ? e.message : e));
    if (!("IntersectionObserver" in window)) return go();
    const io = new IntersectionObserver((ents) => {
      if (ents.some((en) => en.isIntersecting)) { io.disconnect(); go(); }
    }, { rootMargin: "600px 0px" });
    io.observe(sec);
  }

  // ---------- open / closed (IST) ----------
  function updateOpenStatus() {
    const el = $("#open-status");
    if (!el) return;
    try {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
      const [h, m] = parts.split(":").map(Number);
      const now = h * 60 + m;
      const toMin = (s) => { const [a, b] = s.split(":").map(Number); return a * 60 + b; };
      const open = now >= toMin(CFG.hours.opens) && now < toMin(CFG.hours.closes);
      el.textContent = open ? ui().openNow : ui().closedNow;
      el.classList.toggle("is-open", open);
    } catch (e) {
      el.textContent = "";
    }
  }

  // ---------- navigation ----------
  const header = $(".site-header");
  const navToggle = $("#nav-toggle");
  function syncNavToggleLabel() {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-label", open ? ui().menuClose : ui().menuOpen);
  }
  function setNav(open) {
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
    syncNavToggleLabel();
  }

  function initNav() {
    navToggle.addEventListener("click", () => setNav(navToggle.getAttribute("aria-expanded") !== "true"));
    $$("#main-nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight current section in nav
    if ("IntersectionObserver" in window) {
      const links = new Map($$("#main-nav a").map((a) => [a.getAttribute("href").slice(1), a]));
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              links.forEach((a) => a.removeAttribute("aria-current"));
              const a = links.get(en.target.id);
              if (a) a.setAttribute("aria-current", "true");
            }
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    }
  }

  // ---------- reveal on scroll ----------
  function initReveal() {
    const els = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }

  // ---------- lightbox ----------
  function initLightbox() {
    const dlg = $("#lightbox");
    const img = $("#lightbox-img");
    const cap = $("#lightbox-cap");
    if (!dlg || typeof dlg.showModal !== "function") return;
    $$(".g-open").forEach((btn) => {
      btn.addEventListener("click", () => {
        const thumb = btn.querySelector("img");
        const fig = btn.closest("figure");
        img.src = btn.dataset.full;
        img.alt = thumb.alt;
        cap.textContent = fig.querySelector("figcaption").textContent;
        dlg.showModal();
      });
    });
    $("#lightbox-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  // ---------- events ----------
  function initEvents() {
    document.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-tab]");
      if (tab) {
        activeTab = tab.dataset.tab;
        renderMenu();
        const sel = $(`[data-tab="${activeTab}"]`);
        if (sel) sel.focus();
      }
    });

    // Arrow-key navigation between tabs
    $("#menu-tabs").addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const tabs = $$("#menu-tabs [data-tab]");
      const i = tabs.findIndex((b) => b.dataset.tab === activeTab);
      const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      next.click();
    });

    $("#lang-toggle").addEventListener("click", () => {
      lang = lang === "mr" ? "en" : "mr";
      store.set("suruchi-lang", lang);
      applyLang();
    });
  }

  // ---------- boot ----------
  function init() {
    const yr = $("#year");
    if (yr) yr.textContent = new Date().getFullYear();
    captureOriginals();
    initNav();
    initEvents();
    initLightbox();
    applyLang();
    initReveal();
    initGoogleReviews();
    initRvNav();
    updateRvNav();
    setInterval(updateOpenStatus, 60 * 1000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
