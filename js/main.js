/* Suruchi Spl Misal House Cafe — site script (vanilla JS)
 * Everything works without GSAP. GSAP 3.12.5 + ScrollTrigger are loaded after
 * first paint (cdnjs, falling back to assets/vendor) and only add motion.
 */
(function () {
  "use strict";

  const CFG = window.SURUCHI_CONFIG;
  const MENU = window.SURUCHI_MENU;
  const I18N = window.SURUCHI_I18N;
  const IMG = "assets/img/";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  let lang = store.get("suruchi-lang") === "en" ? "en" : "mr";
  let G = null; // gsap once loaded

  // ---------- helpers ----------
  const DEVA = "०१२३४५६७८९";
  const num = (n) => (lang === "mr" ? String(n).replace(/\d/g, (d) => DEVA[d]) : String(n));
  const ui = () => I18N.ui[lang];
  const t = (o) => (o && typeof o === "object" ? o[lang] || o.mr : o);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (p) => (p == null ? ui().ask : MENU.currency + num(p));
  const allItems = () => MENU.categories.flatMap((c) => c.items.filter((i) => i.available !== false));
  const item = (id) => allItems().find((i) => i.id === id);
  const name = (i) => (lang === "en" ? i.en : i.mr);
  const desc = (i) => (lang === "en" ? i.descEn : i.descMr) || "";
  const waLink = (text) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`;
  const chillies = (n, max, cls = "") => Array.from({ length: max }, (_, k) => `<svg class="icon ${k < n ? "on" : ""} ${cls}"><use href="#i-chilli"/></svg>`).join("");

  // ---------- hours (computed in the restaurant's time zone) ----------
  const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  function nowInTz() {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: CFG.timezone, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    const get = (type) => (p.find((x) => x.type === type) || {}).value;
    const wd = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday"));
    return { day: wd, min: Number(get("hour")) % 24 * 60 + Number(get("minute")) };
  }
  const parseRange = (s) => {
    if (!s || s === "closed") return null;
    const [a, b] = s.split("-").map((x) => { const [h, m] = x.split(":").map(Number); return h * 60 + m; });
    return { open: a, close: b };
  };
  function fmtTime(mins) {
    const h = Math.floor(mins / 60), m = mins % 60;
    const h12 = ((h + 11) % 12) + 1;
    const mm = String(m).padStart(2, "0");
    if (lang === "en") return `${h12}:${mm} ${h < 12 ? "AM" : "PM"}`;
    const part = h < 12 ? "सकाळी" : h < 16 ? "दुपारी" : h < 19 ? "संध्याकाळी" : "रात्री";
    return `${part} ${num(h12)}:${num(mm)}`;
  }
  function openStatus() {
    const { day, min } = nowInTz();
    const today = parseRange(CFG.hours[DAY_KEYS[day]]);
    if (today && min >= today.open && min < today.close) return { open: true, text: ui().openNow(fmtTime(today.close)) };
    if (today && min < today.open) return { open: false, text: ui().opensToday(fmtTime(today.open)) };
    for (let k = 1; k <= 7; k++) {
      const d = (day + k) % 7, r = parseRange(CFG.hours[DAY_KEYS[d]]);
      if (r) return { open: false, text: k === 1 ? ui().opensTomorrow(fmtTime(r.open)) : ui().opensOn(ui().days[d], fmtTime(r.open)) };
    }
    return { open: false, text: ui().closedWord };
  }
  function renderHours() {
    const st = openStatus();
    const q = $("#q-status");
    q.classList.toggle("is-open", st.open);
    q.classList.toggle("is-closed", !st.open);
    $(".status-text", q).textContent = st.text;
    const vs = $("#visit-status");
    vs.textContent = st.text;
    vs.className = "status-line " + (st.open ? "is-open" : "is-closed");

    const today = nowInTz().day;
    $("#hours-table tbody").innerHTML = DAY_KEYS.map((k, i) => {
      const r = parseRange(CFG.hours[k]);
      const val = r ? `${fmtTime(r.open)} ${lang === "en" ? "to" : "ते"} ${fmtTime(r.close)}` : ui().closedWord;
      return `<tr class="${i === today ? "is-today" : ""}"${i === today ? ' aria-current="date"' : ""}><td>${ui().days[i]}</td><td>${val}</td></tr>`;
    }).join("");
  }
  function hoursSummary() {
    const ranges = DAY_KEYS.map((k) => CFG.hours[k]);
    const same = ranges.every((r) => r === ranges[0]);
    const r = parseRange(ranges[0]);
    return same && r ? ui().hoursSummary(fmtTime(r.open), fmtTime(r.close)) : "";
  }

  // ---------- config bindings ----------
  function applyConfig() {
    const g = CFG.google;
    const vals = {
      hours: hoursSummary(),
      addrShort: t(CFG.address.short),
      address: t(CFG.address),
      landmark: t(CFG.address.landmark),
      phoneDisplay: CFG.phoneDisplay,
      email: CFG.email,
      tagline: t(CFG.tagline),
      brand: t(CFG.brand),
      ratingShort: g && g.rating ? ui().ratingShort(num(g.rating.toFixed(1))) : "",
      ratingCount: g && g.reviewCount ? ui().ratingCount(num(g.reviewCount)) : ""
    };
    $$("[data-config]").forEach((el) => { const v = vals[el.dataset.config]; if (v) el.textContent = v; });

    const hrefs = {
      tel: `tel:${CFG.phone}`, mail: `mailto:${CFG.email}`, maps: CFG.mapsUrl, directions: CFG.directionsUrl,
      wa: waLink(ui().waGeneric), zomato: CFG.zomatoUrl, swiggy: CFG.swiggyUrl
    };
    $$("[data-href]").forEach((el) => { const v = hrefs[el.dataset.href]; if (v) el.href = v; });

    const show = { google: !!(g && g.rating), zomato: !!CFG.zomatoUrl, swiggy: !!CFG.swiggyUrl };
    $$("[data-show]").forEach((el) => { el.hidden = !show[el.dataset.show]; });

    $("#f-social").innerHTML = CFG.instagramUrl
      ? `<a href="${esc(CFG.instagramUrl)}" target="_blank" rel="noopener"><svg class="icon"><use href="#i-instagram"/></svg><span>Instagram</span></a>` : "";

    const since = $("#story-since");
    since.hidden = !CFG.sinceYear;
    if (CFG.sinceYear) since.textContent = ui().sinceText(num(CFG.sinceYear));
  }

  // ---------- language ----------
  const orig = { html: new Map(), alt: new Map(), aria: new Map(), ph: new Map() };
  function captureOriginals() {
    $$("[data-i18n]").forEach((el) => orig.html.set(el, el.innerHTML));
    $$("[data-i18n-alt]").forEach((el) => orig.alt.set(el, el.alt));
    $$("[data-i18n-aria]").forEach((el) => orig.aria.set(el, el.getAttribute("aria-label")));
    $$("[data-i18n-placeholder]").forEach((el) => orig.ph.set(el, el.placeholder));
  }
  function applyLang() {
    const en = I18N.en, E = lang === "en";
    orig.html.forEach((mr, el) => { el.innerHTML = E && en[el.dataset.i18n] != null ? esc(en[el.dataset.i18n]) : mr; });
    orig.alt.forEach((mr, el) => { el.alt = E && en[el.dataset.i18nAlt] ? en[el.dataset.i18nAlt] : mr; });
    orig.aria.forEach((mr, el) => { el.setAttribute("aria-label", E && en[el.dataset.i18nAria] ? en[el.dataset.i18nAria] : mr); });
    orig.ph.forEach((mr, el) => { el.placeholder = E && en[el.dataset.i18nPlaceholder] ? en[el.dataset.i18nPlaceholder] : mr; });
    document.documentElement.lang = E ? "en" : "mr";
    document.title = ui().title;
    const b = $("#lang-btn");
    b.textContent = ui().langBtn;
    b.setAttribute("aria-label", ui().langAria);
    syncNavLabel();
    applyConfig();
    renderHours();
    renderHeroText();
    renderMenu();
    renderBuilder();
    renderStatsReviews();
    $$(".anat-step .step-no").forEach((el, i) => { el.textContent = num(String(i + 1).padStart(2, "0")); });
  }

  // ---------- navigation ----------
  const nav = $(".nav");
  const navToggle = $("#nav-toggle");
  function syncNavLabel() {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-label", open ? ui().menuClose : ui().menuOpen);
  }
  function setNav(open) {
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
    nav.classList.toggle("nav-open", open);
    syncNavLabel();
  }
  function initNav() {
    navToggle.addEventListener("click", () => setNav(navToggle.getAttribute("aria-expanded") !== "true"));
    $$("#nav-links a").forEach((a) => a.addEventListener("click", () => setNav(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });
    const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if ("IntersectionObserver" in window) {
      const links = new Map($$("#nav-links a").map((a) => [a.getAttribute("href").slice(1), a]));
      const io = new IntersectionObserver((ents) => ents.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.removeAttribute("aria-current"));
        const a = links.get(en.target.id); if (a) a.setAttribute("aria-current", "true");
      }), { rootMargin: "-45% 0px -50% 0px" });
      links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    }
  }

  // ---------- 2. hero slider ----------
  const hero = $("#home");
  const slides = $$(".slide");
  const N = slides.length;
  let cur = 0, busy = false, tl = null;

  function renderHeroText() {
    $$("[data-dish-name]").forEach((el) => { const i = item(el.dataset.dishName); if (i) el.textContent = name(i); });
    $$("[data-dish-desc]").forEach((el) => { const i = item(el.dataset.dishDesc); if (i) el.textContent = desc(i); });
    $$("[data-price]").forEach((el) => { const i = item(el.dataset.price); if (i) el.textContent = money(i.price); });
    $$("[data-spice]").forEach((el) => {
      const i = item(el.dataset.spice); const n = (i && i.spice) || 0;
      el.hidden = !n;
      el.setAttribute("role", "img");
      el.setAttribute("aria-label", ui().spiceAria(num(n)));
      el.innerHTML = chillies(n, 5);
    });
    $$("[data-order]").forEach((el) => { const i = item(el.dataset.order); if (i) el.href = waLink(ui().orderOne(name(i))); });
    slides.forEach((s, k) => {
      const i = item(s.dataset.id);
      s.setAttribute("aria-label", ui().slideLabel(num(k + 1), num(N), i ? name(i) : ""));
    });
    $$(".dot").forEach((d, k) => { const i = item(slides[k].dataset.id); d.setAttribute("aria-label", i ? name(i) : String(k + 1)); });
    announce();
  }
  function announce() {
    const i = item(slides[cur].dataset.id);
    $("#slide-live").textContent = i ? ui().slideLabel(num(cur + 1), num(N), name(i)) : "";
  }
  function setHeroVars(k) {
    const s = CFG.signature[k];
    if (!s) return;
    hero.style.setProperty("--hero-bg", s.bg);
    hero.style.setProperty("--hero-glow", s.glow);
    hero.style.setProperty("--hero-accent", s.accent);
  }
  function updateDots() {
    $$(".dot").forEach((d, k) => { if (k === cur) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    slides.forEach((s, k) => s.setAttribute("aria-hidden", k === cur ? "false" : "true"));
  }
  function instantSwap(next) {
    slides[cur].classList.remove("is-active");
    slides[next].classList.add("is-active");
    cur = next;
    setHeroVars(cur);
    updateDots();
    announce();
  }
  const parts = (s) => ({
    plate: $(".plate", s), word: $(".slide-word span", s),
    floats: $$(".float", s), copy: $(".slide-copy", s), copyKids: Array.from($(".slide-copy", s).children)
  });

  function goTo(next, dir) {
    next = (next + N) % N;
    if (busy || next === cur) return;
    if (!dir) dir = next > cur ? 1 : -1;
    if (!G || reduceMotion) { instantSwap(next); return; }

    busy = true;
    const outS = slides[cur], inS = slides[next];
    const o = parts(outS), n = parts(inS);
    const W = window.innerWidth;
    // Each element leaves just past its OWN nearest screen edge, on one shared duration.
    const exitX = (el) => { const r = el.getBoundingClientRect(); return dir > 0 ? -(r.right + 60) : W - r.left + 60; };
    inS.classList.add("is-active"); // visible so we can measure rest positions
    const enterX = (el) => { const r = el.getBoundingClientRect(); return dir > 0 ? W - r.left + 60 : -(r.right + 60); };
    const inPlateX = enterX(n.plate), inWordX = enterX(n.word), inFloatX = n.floats.map(enterX);

    const D = 0.9, T_IN = D * 0.62, s = CFG.signature[next];
    tl = G.timeline({
      onComplete() {
        outS.classList.remove("is-active");
        G.set([o.plate, o.word, o.copy, ...o.floats, ...o.copyKids], { clearProps: "transform,opacity,visibility" });
        G.set([n.plate, n.word, ...n.floats, ...n.copyKids], { clearProps: "transform,opacity,visibility" });
        cur = next; busy = false; tl = null;
        updateDots(); announce();
      }
    });
    tl.to(hero, { "--hero-bg": s.bg, "--hero-glow": s.glow, "--hero-accent": s.accent, duration: D * 1.5, ease: "power2.inOut" }, 0)
      // exits: same start, same duration
      .to(o.plate, { x: exitX(o.plate), rotation: -290 * dir, duration: D, ease: "back.in(0.8)" }, 0)
      .to(o.word, { x: exitX(o.word), rotationY: 60 * dir, duration: D, ease: "power3.in" }, 0)
      .to(o.floats, { x: (k, el) => exitX(el), duration: D, ease: "back.in(1.6)" }, 0)
      .to(o.copy, { autoAlpha: 0, y: 16, duration: D * 0.4, ease: "power2.in" }, 0)
      // entries
      .fromTo(n.plate, { x: inPlateX, rotation: 290 * dir }, { x: 0, rotation: 0, duration: D * 1.1, ease: "power4.out" }, T_IN)
      .fromTo(n.word, { x: inWordX, rotationY: -60 * dir }, { x: 0, rotationY: 0, duration: D * 1.1, ease: "power4.out" }, T_IN)
      .fromTo(n.floats, { x: (k) => inFloatX[k] }, { x: 0, duration: D, ease: "power4.out", stagger: 0.05 }, T_IN)
      .fromTo(n.copyKids, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.06 }, T_IN + 0.2);
  }

  function initSlider() {
    setHeroVars(0);
    updateDots();
    $("#slide-prev").addEventListener("click", () => goTo(cur - 1, -1));
    $("#slide-next").addEventListener("click", () => goTo(cur + 1, 1));
    $$(".dot").forEach((d) => d.addEventListener("click", () => goTo(Number(d.dataset.go))));
    document.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const a = document.activeElement;
      if (a && (a.matches("input, textarea, select, [role=tab]") || a.closest(".menu-tabs"))) return;
      const r = hero.getBoundingClientRect();
      if (r.bottom < window.innerHeight * 0.35 || r.top > window.innerHeight * 0.65) return;
      e.preventDefault();
      if (e.key === "ArrowRight") goTo(cur + 1, 1); else goTo(cur - 1, -1);
    });
    let sx = 0, sy = 0, tracking = false;
    hero.addEventListener("touchstart", (e) => { const p = e.touches[0]; sx = p.clientX; sy = p.clientY; tracking = true; }, { passive: true });
    hero.addEventListener("touchend", (e) => {
      if (!tracking) return; tracking = false;
      const p = e.changedTouches[0], dx = p.clientX - sx, dy = p.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 1.3 * Math.abs(dy)) { if (dx < 0) goTo(cur + 1, 1); else goTo(cur - 1, -1); }
    }, { passive: true });
    window.addEventListener("resize", () => { if (tl && tl.isActive()) tl.progress(1); });
  }

  // ---------- 4. menu (menu book + search) ----------
  let activeTab = "all", query = "";
  const norm = (s) => String(s || "").toLowerCase();
  function hl(text) {
    if (!query) return esc(text);
    const i = norm(text).indexOf(norm(query));
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + query.length)) + "</mark>" + esc(text.slice(i + query.length));
  }
  function renderMenu() {
    const tabs = [{ id: "all", label: ui().all }].concat(MENU.categories.map((c) => ({ id: c.id, label: t(c) })));
    $("#menu-tabs").innerHTML = tabs.map((tb) =>
      `<button type="button" role="tab" id="tab-${tb.id}" aria-controls="menu-list" aria-selected="${tb.id === activeTab}" tabindex="${tb.id === activeTab ? 0 : -1}" data-tab="${tb.id}">${esc(tb.label)}</button>`).join("");

    const q = norm(query.trim());
    const cats = MENU.categories.filter((c) => q || activeTab === "all" || c.id === activeTab);
    let count = 0;
    const sections = cats.map((c) => {
      const items = c.items.filter((i) => i.available !== false && (!q || [i.mr, i.en, i.descMr, i.descEn].some((x) => norm(x).includes(q))));
      count += items.length;
      if (!items.length) return "";
      return `<section class="m-group" aria-label="${esc(t(c))}">
        <header class="m-group-head"><h3>${esc(t(c))}</h3></header>
        <ul class="m-items">${items.map((i) => `<li class="m-item">
          <div class="m-line">
            <span class="m-name">${i.veg ? `<span class="veg-mark" role="img" aria-label="${esc(ui().veg)}"></span>` : ""}${hl(name(i))}${i.spice ? `<span class="m-chillies" role="img" aria-label="${esc(ui().spiceAria(num(i.spice)))}">${chillies(i.spice, i.spice)}</span>` : ""}${i.jain ? `<span class="m-tag m-jain">${esc(ui().jain)}</span>` : ""}${i.signature ? `<span class="m-tag m-sig">${esc(ui().signature)}</span>` : ""}</span>
            <span class="m-dots" aria-hidden="true"></span>
            <span class="m-price">${money(i.price)}</span>
          </div>
          <p class="m-desc">${esc(desc(i))}</p>
        </li>`).join("")}</ul>
      </section>`;
    }).join("");
    const list = $("#menu-list");
    list.setAttribute("aria-labelledby", `tab-${q ? "all" : activeTab}`);
    list.innerHTML = `<div class="menu-book">
      <span class="mb-gem mb-gem-top" aria-hidden="true"></span>
      ${count ? sections : `<p class="mb-empty" role="status">${esc(ui().noResults(query.trim()))}</p>`}
      <footer class="mb-foot">
        <p class="mb-parcel"><svg class="icon"><use href="#i-parcel"/></svg>${esc(ui().parcel)}</p>
        <p class="mb-note">${esc(ui().priceNote)}</p>
      </footer>
      <span class="mb-gem mb-gem-bottom" aria-hidden="true"></span>
    </div>`;
  }
  function initMenu() {
    $("#menu-tabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tab]"); if (!b) return;
      activeTab = b.dataset.tab; renderMenu(); const s = $(`[data-tab="${activeTab}"]`); if (s) s.focus();
    });
    $("#menu-tabs").addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const tabs = $$("#menu-tabs [data-tab]"); const i = tabs.findIndex((b) => b.dataset.tab === activeTab);
      tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length].click();
    });
    $("#menu-search").addEventListener("input", (e) => { query = e.target.value; renderMenu(); });
  }

  // ---------- 6. tikhat-meter ----------
  const TK_COLORS = ["#a6460f", "#9c3311", "#8a2010", "#5e0a07"];
  function setStage(n) {
    $(".tikhat").style.setProperty("--tk", TK_COLORS[n - 1]);
    $("#gauge-fill").style.setProperty("--fill", `${n * 25}%`);
    $$("#gauge-chillies .icon").forEach((c, k) => c.classList.toggle("on", k < n));
    $$(".stage").forEach((s) => s.classList.toggle("is-on", Number(s.dataset.stage) === n));
  }
  function initTikhat() {
    $("#gauge-chillies").innerHTML = chillies(0, 4);
    setStage(1);
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) setStage(Number(en.target.dataset.stage)); }),
      { rootMargin: "-45% 0px -45% 0px" });
    $$(".stage").forEach((s) => io.observe(s));
  }

  // ---------- 7. build your misal ----------
  const B = { style: MENU.builder.styles[0], spice: 1, pav: 0, addons: new Set(), qty: 1 };
  let shownTotal = null;
  const addonDef = (id) => MENU.builder.addons.find((a) => a.id === id);
  const addonName = (a) => (a.request ? t(a) : name(item(a.id)));
  const addonPrice = (a) => (a.request ? null : item(a.id).price);
  function builderTotal() {
    const pav = item(MENU.builder.extraPavItem).price;
    let per = item(B.style).price + B.pav * pav;
    B.addons.forEach((id) => { const p = addonPrice(addonDef(id)); if (p) per += p; });
    return per * B.qty;
  }
  function chip(type, nameAttr, value, checked, inner) {
    return `<label class="chip"><input type="${type}" name="${nameAttr}" value="${esc(value)}"${checked ? " checked" : ""}><span>${inner}</span></label>`;
  }
  function renderBuilder() {
    $("#b-styles").innerHTML = MENU.builder.styles.map((id) => {
      const i = item(id), sig = CFG.signature.find((s) => s.id === id);
      const img = sig ? `<img src="${IMG}${sig.image}-320.webp" alt="" width="34" height="34" loading="lazy">` : "";
      return chip("radio", "b-style", id, B.style === id, `${img}${esc(name(i))} <small>${money(i.price)}</small>`);
    }).join("");
    $("#b-spice").innerHTML = ui().spiceLevels.map((lv, k) =>
      chip("radio", "b-spice", k, B.spice === k, `<span class="spice" aria-hidden="true">${chillies(k + 1, k + 1)}</span>${esc(lv)}`)).join("");
    const pavP = item(MENU.builder.extraPavItem).price;
    $("#b-pav").innerHTML = ui().pavOpts.map((lv, k) =>
      chip("radio", "b-pav", k, B.pav === k, `${esc(lv)}${k ? ` <small>${money(pavP * k)}</small>` : ""}`)).join("");
    $("#b-addons").innerHTML = MENU.builder.addons.map((a) => {
      const p = addonPrice(a);
      return chip("checkbox", "b-addon", a.id, B.addons.has(a.id), `<svg aria-hidden="true"><use href="#f-${a.icon}"/></svg>${esc(addonName(a))} <small>${p == null ? esc(ui().request) : money(p)}</small>`);
    }).join("");
    $("#qty-out").textContent = num(B.qty);
    renderStack();
    updateTotal(true);
  }
  function renderStack() {
    const sig = CFG.signature.find((s) => s.id === B.style);
    if (sig) $("#b-plate-img").src = `${IMG}${sig.image}-320.webp`;
    const icons = [];
    for (let k = 0; k < B.pav; k++) icons.push("pav");
    B.addons.forEach((id) => icons.push(addonDef(id).icon));
    $("#b-stack").innerHTML = icons.map((ic) => `<span class="stack-item"><svg><use href="#f-${ic}"/></svg></span>`).join("");
  }
  function updateTotal(instant) {
    const target = builderTotal();
    const el = $("#b-total-val");
    if (!G || reduceMotion || instant || shownTotal == null) { shownTotal = target; el.textContent = MENU.currency + num(target); return; }
    const o = { v: shownTotal };
    G.to(o, { v: target, duration: 0.5, ease: "power2.out", onUpdate: () => { el.textContent = MENU.currency + num(Math.round(o.v)); } });
    G.fromTo(el, { scale: 1.12 }, { scale: 1, duration: 0.4, ease: "back.out(2)" });
    shownTotal = target;
  }
  function flyToPlate(fromEl, icon) {
    if (!G || reduceMotion) return;
    const a = fromEl.getBoundingClientRect(), b = $("#b-plate").getBoundingClientRect();
    if (b.bottom < 0 || b.top > window.innerHeight) return; // plate off-screen (mobile): skip
    const dot = document.createElement("span");
    dot.className = "fly-dot";
    dot.innerHTML = `<svg><use href="#f-${icon}"/></svg>`;
    dot.style.left = `${a.left + a.width / 2}px`;
    dot.style.top = `${a.top + a.height / 2}px`;
    document.body.appendChild(dot);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    G.to(dot, {
      keyframes: [{ x: dx * 0.5, y: dy * 0.5 - 120, duration: 0.32, ease: "power1.out" }, { x: dx, y: dy, scale: 0.6, duration: 0.32, ease: "power1.in" }],
      onComplete: () => { dot.remove(); G.fromTo("#b-plate", { scale: 1.05 }, { scale: 1, duration: 0.35, ease: "back.out(3)" }); }
    });
  }
  function buildMessage() {
    const u = ui(), w = u.waOrder, st = item(B.style), pavP = item(MENU.builder.extraPavItem).price;
    const priced = [], reqs = [];
    B.addons.forEach((id) => { const a = addonDef(id), p = addonPrice(a); if (p == null) reqs.push(addonName(a)); else priced.push(`${addonName(a)} (${money(p)})`); });
    const L = [w.hello, "",
      `• ${w.dish}: ${name(st)} (${money(st.price)} ${w.each})`,
      `• ${w.qty}: ${num(B.qty)}`,
      `• ${w.spice}: ${u.spiceLevels[B.spice]}`,
      `• ${w.pav}: ${B.pav ? `${u.pavOpts[B.pav]} (${money(pavP * B.pav)})` : w.none}`,
      `• ${w.addons}: ${priced.length ? priced.join(", ") : w.none}`];
    if (reqs.length) L.push(`• ${w.requests}: ${reqs.join(", ")}`);
    L.push("", `${w.total}: ${MENU.currency}${num(builderTotal())}`);
    const nm = $("#b-name").value.trim(), tm = $("#b-time").value;
    if (nm) L.push(`${w.name}: ${nm}`);
    if (tm) { const [h, m] = tm.split(":").map(Number); L.push(`${w.time}: ${fmtTime(h * 60 + m)}`); }
    L.push("", w.pay);
    return L.join("\n");
  }
  function initBuilder() {
    const form = $("#builder");
    form.addEventListener("change", (e) => {
      const el = e.target;
      if (el.name === "b-style") B.style = el.value;
      else if (el.name === "b-spice") B.spice = Number(el.value);
      else if (el.name === "b-pav") { const prev = B.pav; B.pav = Number(el.value); if (B.pav > prev) flyToPlate(el.parentElement, "pav"); }
      else if (el.name === "b-addon") {
        if (el.checked) { B.addons.add(el.value); flyToPlate(el.parentElement, addonDef(el.value).icon); } else B.addons.delete(el.value);
      } else return;
      renderStack();
      updateTotal();
    });
    $("#qty-minus").addEventListener("click", () => { B.qty = Math.max(1, B.qty - 1); $("#qty-out").textContent = num(B.qty); updateTotal(); });
    $("#qty-plus").addEventListener("click", () => { B.qty = Math.min(20, B.qty + 1); $("#qty-out").textContent = num(B.qty); updateTotal(); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const url = waLink(buildMessage());
      const w = window.open(url, "_blank", "noopener");
      if (!w) window.location.href = url;
    });
  }

  // ---------- 8 & 10. stats / reviews (only real data) ----------
  function renderStatsReviews() {
    const stats = CFG.realStats || [];
    $("#stats").hidden = !stats.length;
    $("#stats-grid").innerHTML = stats.map((s) => `<div class="stat"><strong data-count="${Number(s.value) || 0}">${num(s.value)}</strong><span>${esc(t(s.label))}</span></div>`).join("");
    const revs = (CFG.realReviews || []).filter((r) => r && r.text && r.author);
    $("#reviews").hidden = !revs.length;
    $("#reviews-grid").innerHTML = revs.map((r) => `<figure class="review"><blockquote>${esc(t(r.text))}</blockquote><figcaption>${esc(r.author)}${r.source ? `, ${esc(r.source)}` : ""}</figcaption></figure>`).join("");
  }

  // ---------- GSAP (progressive enhancement) ----------
  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.async = true; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  }
  async function loadGsap() {
    const cdn = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/";
    try { await loadScript(cdn + "gsap.min.js"); } catch (e) { await loadScript("assets/vendor/gsap.min.js"); }
    try { await loadScript(cdn + "ScrollTrigger.min.js"); } catch (e) { await loadScript("assets/vendor/ScrollTrigger.min.js"); }
    if (!window.gsap) throw new Error("gsap unavailable");
  }
  function initMotion() {
    G = window.gsap;
    if (window.ScrollTrigger) G.registerPlugin(window.ScrollTrigger);
    if (reduceMotion) return;

    // idle bobbing on the inner images only
    G.to($$(".plate-img"), { y: -8, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
    $$(".float-img").forEach((f, k) => G.to(f, { y: k % 2 ? 10 : -12, duration: 2 + (k % 3) * 0.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: (k % 4) * 0.25 }));

    if (!window.ScrollTrigger) return;
    const mm = G.matchMedia();
    mm.add("(min-width: 900px)", () => {
      // 5. anatomy: pinned, the plate builds itself
      const grid = $("#anat-grid");
      const layers = ["usal", "tarri", "farsan", "onion", "coriander", "lemon", "pav"].map((id) => $(`.anat-svg [data-layer="${id}"]`));
      const steps = $$(".anat-step");
      grid.classList.add("is-scrub");
      const from = [
        { autoAlpha: 0, scale: 0.6, transformOrigin: "50% 50%" },
        { autoAlpha: 0, scale: 0.3, transformOrigin: "50% 50%" },
        { autoAlpha: 0, y: -50 },
        { autoAlpha: 0, y: -40 },
        { autoAlpha: 0, y: -40, scale: 0.8, transformOrigin: "50% 50%" },
        { autoAlpha: 0, x: 60, rotation: 40, transformOrigin: "50% 50%" },
        { autoAlpha: 0, x: 160 }
      ];
      const ttl = G.timeline({
        scrollTrigger: {
          trigger: grid, start: () => `top top+=${$(".nav").offsetHeight + 20}`, end: () => `+=${window.innerHeight * 2.4}`,
          pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate(self) {
            const idx = Math.min(layers.length - 1, Math.floor(self.progress * layers.length * 0.999));
            steps.forEach((s, k) => s.classList.toggle("is-on", k <= idx));
          }
        }
      });
      layers.forEach((l, k) => ttl.fromTo(l, from[k], { autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: 1, ease: "power2.out" }, k));
      steps[0].classList.add("is-on");
      return () => { grid.classList.remove("is-scrub"); steps.forEach((s) => s.classList.remove("is-on")); };
    });

    // gentle entrance for section headings (content is visible if this never runs)
    $$(".sec-head").forEach((h) => G.from(h.children, { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 85%", once: true } }));
  }

  // ---------- boot ----------
  function init() {
    $("#year").textContent = new Date().getFullYear();
    captureOriginals();
    initNav();
    initSlider();
    initMenu();
    initTikhat();
    initBuilder();
    applyLang();
    $("#lang-btn").addEventListener("click", () => { lang = lang === "mr" ? "en" : "mr"; store.set("suruchi-lang", lang); applyLang(); });
    setInterval(renderHours, 60 * 1000);

    const start = () => loadGsap().then(initMotion).catch(() => { /* motion is optional */ });
    if (document.readyState === "complete") setTimeout(start, 0);
    else window.addEventListener("load", () => setTimeout(start, 0));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // test hook
  window.__suruchi = { goTo: (i, d) => goTo(i, d), state: () => ({ cur, busy }), buildMessage: () => buildMessage(), B };
})();
