/* Suruchi Spl Misal House Cafe — site behaviour
 * Reads: SURUCHI_CONFIG, SURUCHI_MENU, SURUCHI_REVIEWS, SURUCHI_I18N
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
  const basket = new Map(); // id -> qty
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
      "whatsapp-order": waLink(ui().waGeneric)
    };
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

    // stars
    const stars = $("#rating-stars");
    if (stars) {
      const full = Math.round(g.rating * 2) / 2;
      stars.innerHTML = [1, 2, 3, 4, 5]
        .map((n) => {
          const cls = full >= n ? "full" : full >= n - 0.5 ? "half" : "";
          return `<svg class="icon star ${cls}"><use href="#i-star"/></svg>`;
        })
        .join("");
    }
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
    renderBasket();
    updateOpenStatus();
  }

  // ---------- menu ----------
  function ctlHTML(id) {
    const q = basket.get(id) || 0;
    if (!q) {
      return `<button type="button" class="add-btn" data-add="${id}" aria-label="${esc(ui().addAria)}: ${esc(name(itemById(id)))}">
        <svg class="icon"><use href="#i-plus"/></svg><span>${esc(ui().add)}</span></button>`;
    }
    return `<div class="stepper" role="group" aria-label="${esc(name(itemById(id)))}">
      <button type="button" data-remove="${id}" aria-label="${esc(ui().removeAria)}"><svg class="icon"><use href="#i-minus"/></svg></button>
      <span aria-live="polite">${num(q)}</span>
      <button type="button" data-add="${id}" aria-label="${esc(ui().addAria)}"><svg class="icon"><use href="#i-plus"/></svg></button>
    </div>`;
  }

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
            <div class="ctl" data-ctl="${i.id}">${ctlHTML(i.id)}</div>
          </div>
        </article>`;
      })
      .join("");

    // Tabs
    const tabs = [{ id: "all", label: ui().all }].concat(MENU.categories.map((c) => ({ id: c.id, label: t(c) })));
    $("#menu-tabs").innerHTML = tabs
      .map((tb) => `<button type="button" role="tab" id="tab-${tb.id}" aria-controls="menu-list" aria-selected="${tb.id === activeTab}" data-tab="${tb.id}">${esc(tb.label)}</button>`)
      .join("");

    // List
    const cats = MENU.categories.filter((c) => activeTab === "all" || c.id === activeTab);
    $("#menu-list").setAttribute("aria-labelledby", `tab-${activeTab}`);
    $("#menu-list").innerHTML = cats
      .map((c) => {
        const items = c.items.filter((i) => i.available !== false);
        if (!items.length) return "";
        return `<div class="m-group">
          <h3 class="m-group-title">${esc(t(c))}</h3>
          <ul>${items
            .map(
              (i) => `<li class="m-item">
              <div class="m-info">
                <div class="m-line">
                  <span class="m-name">${esc(name(i))}${i.spicy ? ` <svg class="icon m-hot" aria-label="${esc(ui().spicy)}"><use href="#i-flame"/></svg>` : ""}</span>
                  <span class="m-dots" aria-hidden="true"></span>
                  <span class="m-price">${money(i.price)}</span>
                </div>
                <p class="m-desc">${esc(desc(i))}</p>
              </div>
              <div class="ctl" data-ctl="${i.id}">${ctlHTML(i.id)}</div>
            </li>`
            )
            .join("")}</ul>
        </div>`;
      })
      .join("");
  }

  function refreshControls() {
    $$("[data-ctl]").forEach((el) => { el.innerHTML = ctlHTML(el.dataset.ctl); });
  }

  // ---------- basket ----------
  function basketTotals() {
    let count = 0, total = 0, unpriced = false;
    basket.forEach((q, id) => {
      const i = itemById(id);
      count += q;
      if (i.price == null) unpriced = true; else total += i.price * q;
    });
    return { count, total, unpriced };
  }

  function buildMessage() {
    const u = ui();
    const lines = [u.waHello, ""];
    basket.forEach((q, id) => {
      const i = itemById(id);
      const p = i.price == null ? u.waAskPrice : MENU.currency + num(i.price * q);
      lines.push(`• ${name(i)} × ${num(q)} — ${p}`);
    });
    const { total, unpriced } = basketTotals();
    lines.push("", `${u.waTotal}: ${MENU.currency}${num(total)}${unpriced ? " + " + u.waAskPrice : ""}`);
    const type = ($('input[name="otype"]:checked') || {}).value;
    lines.push(`${u.waType}: ${type === "dinein" ? u.waDine : u.waParcel}`);
    const note = $("#basket-note").value.trim();
    if (note) lines.push(`${u.waNote}: ${note}`);
    return lines.join("\n");
  }

  function renderBasket() {
    const { count, total, unpriced } = basketTotals();
    const bar = $("#basket-bar");
    bar.hidden = count === 0;
    document.body.classList.toggle("has-basket", count > 0);
    $("#basket-count").textContent = ui().items(num(count));
    const totalTxt = MENU.currency + num(total) + (unpriced ? "+" : "");
    $("#basket-total").textContent = totalTxt;
    $("#basket-sum").textContent = totalTxt;

    $("#basket-items").innerHTML = Array.from(basket.entries())
      .map(([id, q]) => {
        const i = itemById(id);
        return `<li><div><strong>${esc(name(i))}</strong><span>${i.price == null ? ui().ask : MENU.currency + num(i.price) + " × " + num(q)}</span></div>
          <div class="ctl" data-ctl="${id}">${ctlHTML(id)}</div></li>`;
      })
      .join("");
    $("#basket-send").href = waLink(buildMessage());

    const drawer = $("#basket-drawer");
    if (count === 0 && drawer.open) drawer.close();
  }

  function changeQty(id, delta) {
    if (!itemById(id)) return;
    const q = Math.max(0, (basket.get(id) || 0) + delta);
    if (q) basket.set(id, q); else basket.delete(id);
    refreshControls();
    renderBasket();
  }

  // ---------- reviews ----------
  function renderReviews() {
    const box = $("#testimonials");
    const list = REVIEWS.filter((r) => r && r.name && r.text);
    box.hidden = list.length === 0;
    if (!list.length) return;
    box.innerHTML = list
      .map((r) => {
        const rating = Math.max(1, Math.min(5, Math.round(r.rating || 5)));
        const stars = Array.from({ length: 5 }, (_, n) => `<svg class="icon star ${n < rating ? "full" : ""}"><use href="#i-star"/></svg>`).join("");
        return `<figure class="t-card reveal is-visible">
          <div class="stars" aria-label="${rating}/5">${stars}</div>
          <blockquote>${esc(t(r.text))}</blockquote>
          <figcaption><strong>${esc(r.name)}</strong>${r.source ? `<span>${esc(r.source)}</span>` : ""}</figcaption>
        </figure>`;
      })
      .join("");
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
      const add = e.target.closest("[data-add]");
      const rem = e.target.closest("[data-remove]");
      const tab = e.target.closest("[data-tab]");
      if (add) changeQty(add.dataset.add, 1);
      else if (rem) changeQty(rem.dataset.remove, -1);
      else if (tab) {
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

    const drawer = $("#basket-drawer");
    $("#basket-open").addEventListener("click", () => {
      if (typeof drawer.showModal === "function") drawer.showModal();
    });
    $("#basket-close").addEventListener("click", () => drawer.close());
    drawer.addEventListener("click", (e) => { if (e.target === drawer) drawer.close(); });
    $("#basket-clear").addEventListener("click", () => {
      basket.clear();
      refreshControls();
      renderBasket();
    });
    $("#basket-note").addEventListener("input", () => { $("#basket-send").href = waLink(buildMessage()); });
    $$('input[name="otype"]').forEach((r) => r.addEventListener("change", () => { $("#basket-send").href = waLink(buildMessage()); }));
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
    setInterval(updateOpenStatus, 60 * 1000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
