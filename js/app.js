// =====================================================================
// GunBase 火械基地 — app.js
// 8-language catalog + inquiry cart + quote request (no backend).
// =====================================================================
(function () {
  "use strict";

  var CFG = window.GUNBASE_CONFIG;
  var I18N = window.I18N;
  var CATS = window.GUNBASE_CATEGORIES;
  // Old links (#hardware) must keep working after the category was renamed.
  var CAT_ALIAS = { hardware: "laser", metal: "mounts" };
  function normCat(id) { return CAT_ALIAS[id] || id; }
  // "#accessories/ar15" → { cat: "accessories", series: "ar15" }
  function parseHash() {
    var parts = (window.location.hash || "").replace(/^#/, "").split("/");
    return { cat: normCat(parts[0] || ""), series: (parts[1] || "").toLowerCase() };
  }
  // Platform families ("series") are a second level under Firearm Parts:
  // buyers pick the weapon family first, then the part. A category opts in by
  // owning a series list, so a future category can reuse the same browser.
  var SERIES = window.GUNBASE_SERIES || [];
  var SGROUPS = window.GUNBASE_SERIES_GROUPS || [];
  var SERIES_CATS = { accessories: true };
  function seriesOf(catId) { return SERIES_CATS[catId] ? SERIES : []; }
  // Old "#accessories/ak" links predate the family split, so they resolve to
  // the classic 7.62x39 branch instead of dying on an unknown id.
  var SERIES_ALIAS = { ak: "ak47" };
  function normSeries(id) {
    var key = SERIES_ALIAS[id] || id;
    return SERIES.filter(function (s) { return s.id === key; }).length ? key : null;
  }
  function seriesById(id) {
    return SERIES.filter(function (s) { return s.id === id; })[0] || null;
  }
  var LANGS = window.GUNBASE_LANGS;
  var S2T = window.GUNBASE_S2T || { map: {}, words: [] };

  // ---------- state ----------
  // Guard against stale / unknown values stored by older builds.
  var lang = (function () {
    var v = window.GUNBASE_STORE.getItem("gunbase_lang") || "en";
    return LANGS.filter(function (x) { return x.id === v; }).length ? v : "en";
  })();
  // No "All Products" view: visitors always browse one category at a time.
  // Start on the first category that actually has products.
  function defaultCat() {
    var counts = {};
    getProducts().forEach(function (p) { counts[p.category] = (counts[p.category] || 0) + 1; });
    var first = CATS.filter(function (c) { return counts[c.id]; })[0];
    return first ? first.id : (CATS[0] ? CATS[0].id : "scopes");
  }
  var activeCat = defaultCat();
  var activeSeries = null;          // null = series wall, otherwise a series id
  var searchTerm = "";
  var cart = loadCart();            // [{id, qty}]
  var lastInquiry = null;           // for modal email / print

  // ---------- helpers ----------
  function t(key) {
    // The series browser keeps its copy in a separate, small dictionary
    // (js/i18n-series.js) so the main one does not grow for one feature.
    var SG = window.I18N_SG || {};
    return (I18N[lang] && I18N[lang][key]) || (SG[lang] && SG[lang][key]) ||
           (I18N.en && I18N.en[key]) || (SG.en && SG.en[key]) || key;
  }
  // Product data carries only en / zh fields. pt / fr / ar / hi (and Spanish)
  // fall back to English; Traditional Chinese renders the Simplified source
  // through a character map, so no product record needs to be duplicated.
  var PH = {}, PH_KEYS = [];
  (S2T.words || []).forEach(function (w) { PH[w[0]] = w[1]; PH_KEYS.push(w[0]); });
  PH_KEYS.sort(function (a, b) { return b.length - a.length; });   // longest match first
  var PH_RE = PH_KEYS.length ? new RegExp(PH_KEYS.join("|"), "g") : null;
  function toHant(x) {
    x = String(x == null ? "" : x);
    if (PH_RE) x = x.replace(PH_RE, function (m) { return PH[m]; });
    return x.replace(/[\u3400-\u9fff]/g, function (c) { return S2T.map[c] || c; });
  }
  function loc(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    if (obj[lang]) return obj[lang];
    if (lang === "zh-TW") return toHant(obj.zh || obj.en || "");
    return obj.en || obj.zh || "";
  }
  function sub(obj) {
    if (!obj) return "";
    if (lang === "en") return obj.zh || "";
    if (lang === "zh" || lang === "zh-TW") return obj.en || "";
    return "";  // pt/fr/ar/hi/es: primary name is already English, no duplicate subline
  }
  // Structured detail fields ({en:[], zh:[]} or {en:[[k,v]], zh:[[k,v]]}).
  // Spanish / Portuguese / French / Arabic / Hindi reuse the English record.
  function pickLangField(p, field) {
    var src = p[field];
    if (!src) return null;
    var out;
    if (lang === "zh") out = src.zh || src.en;
    else if (lang === "zh-TW") {
      var zh = src.zh || src.en;
      out = Array.isArray(zh)
        ? zh.map(function (r) { return Array.isArray(r) ? [toHant(r[0]), toHant(r[1])] : toHant(r); })
        : (typeof zh === "string" ? toHant(zh) : zh);
    } else out = src[lang] || src.en;
    return out || null;
  }
  function langMeta() {
    return LANGS.filter(function (x) { return x.id === lang; })[0] || LANGS[0];
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function getProducts() {
    var p = window.GUNBASE_STORE.getItem("gunbase_preview");
    if (p) { try { return JSON.parse(p); } catch (e) {} }
    var base = window.GUNBASE_PRODUCTS || [];
    var soon = window.GUNBASE_COMING_SOON || [];
    var extra = window.GUNBASE_SCOPE_SWITCH || [];   // standalone docs (e.g. Scope Switch)
    var others = window.GUNBASE_OTHER_PRODUCTS || []; // partner-supplied / other products
    var partnerScopes = window.GUNBASE_PARTNER_SCOPES || [];  // partner-supplied optics catalog
    var smartGlasses = window.GUNBASE_SMART_GLASSES || [];    // partner-supplied smart eyewear
    var thermal = window.GUNBASE_THERMAL || [];              // thermal imaging (new category)
    var mounts = window.GUNBASE_MOUNTS || [];                 // optional mounts (from S213 manual)
    return base.concat(soon).concat(extra).concat(others).concat(partnerScopes).concat(smartGlasses).concat(thermal).concat(mounts);
  }
  function catLabel(id) {
    var c = CATS.filter(function (x) { return x.id === id; })[0];
    return c ? t(c.key) : id;
  }
  // Badges sit on a narrow strip over the product photo, so categories with a
  // long full name carry a short label for that spot only.
  function catShort(id) {
    var c = CATS.filter(function (x) { return x.id === id; })[0];
    if (!c) return id;
    return c.shortKey ? t(c.shortKey) : t(c.key);
  }
  // Inject machine-readable Product schema for all real (non-placeholder) items.
  // Google's JS renderer picks this up; helps product-level rich results.
  function injectProductSchema() {
    try {
      var base = (window.GUNBASE_PRODUCTS || [])
        .concat(window.GUNBASE_SCOPE_SWITCH || [])
        .concat(window.GUNBASE_OTHER_PRODUCTS || [])
        .concat(window.GUNBASE_PARTNER_SCOPES || [])
        .concat(window.GUNBASE_SMART_GLASSES || [])
        .concat(window.GUNBASE_THERMAL || []);
      var nodes = base.map(function (p) {
        var data = {
          "@context": "https://schema.org",
          "@type": "Product",
          "name": p.name.en,
          "alternateName": p.name.zh,
          "category": catLabel(p.category),
          "brand": { "@type": "Brand", "name": "GunBase" },
          "sku": p.sku,
          "description": (p.desc && (p.desc.en || p.desc.zh)) ? (p.desc.en || p.desc.zh) : (p.name.en + " — " + catLabel(p.category))
        };
        if (p.image) {
          var raw = String(p.image).trim();
          data.image = /^https?:/i.test(raw)
            ? raw
            : "https://gunbase-optics.com/" + (raw.indexOf("/") !== -1 ? raw : "images/" + raw);
        }
        return data;
      });
      if (!nodes.length) return;
      var s = document.createElement("script");
      s.type = "application/ld+json";
      s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
      document.head.appendChild(s);
    } catch (e) {}
  }
  function loadCart() {
    try {
      var raw = JSON.parse(window.GUNBASE_STORE.getItem("gunbase_cart")) || [];
      // Drop IDs that are no longer in the catalog (e.g. discontinued SKUs)
      // so an old saved cart can never break the inquiry form.
      return raw.filter(function (it) { return it && it.id && !!findProduct(it.id); });
    } catch (e) { return []; }
  }
  function saveCart() { window.GUNBASE_STORE.setItem("gunbase_cart", JSON.stringify(cart)); }
  function findProduct(id) {
    return getProducts().filter(function (p) { return p.id === id; })[0];
  }
  function cartTotalQty() {
    return cart.reduce(function (s, it) { return s + it.qty; }, 0);
  }

  // Crosshair placeholder SVG (used on cards / detail when no image)
  function crosshairSVG(size) {
    size = size || 72;
    return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="50" cy="50" r="34" stroke="#f5a623" stroke-width="2" opacity=".5"/>' +
      '<line x1="50" y1="6" x2="50" y2="24" stroke="#f5a623" stroke-width="2" opacity=".7"/>' +
      '<line x1="50" y1="76" x2="50" y2="94" stroke="#f5a623" stroke-width="2" opacity=".7"/>' +
      '<line x1="6" y1="50" x2="24" y2="50" stroke="#f5a623" stroke-width="2" opacity=".7"/>' +
      '<line x1="76" y1="50" x2="94" y2="50" stroke="#f5a623" stroke-width="2" opacity=".7"/>' +
      '<circle cx="50" cy="50" r="5" fill="#f5a623" opacity=".9"/>' +
      '</svg>';
  }
  // Resolve image path: bare filename -> images/ folder; URLs / paths kept as-is
  function imgSrc(p) {
    var im = p && p.image ? String(p.image).trim() : "";
    if (!im) return "";
    if (/^(https?:|data:|\/)/i.test(im)) return im;
    if (im.indexOf("/") !== -1) return im;
    return "images/" + im;
  }
  // Brand watermark for product photos. Rendered as an overlay (not burned into
  // the JPEG) so object-fit: cover, hover zoom and the thumbnail strip can never
  // crop or hide it. A dark plate keeps the white wordmark legible on white photos.
  function wmHtml(p) {
    if (!imgSrc(p)) return "";
    return '<span class="gb-wm" aria-hidden="true"><img src="assets/logo-white.png" alt="" /></span>';
  }
  // On image load error, swap for the crosshair placeholder
  window.gbImgErr = function (img) {
    if (!img || !img.parentNode) return;
    var ph = document.createElement("div");
    ph.className = "card__ph";
    ph.innerHTML = crosshairSVG();
    img.parentNode.replaceChild(ph, img);
  };

  // ---------- optional multi-photo gallery ----------
  // A product may declare "images": [file, ...]. First entry is the main photo;
  // the rest become clickable thumbnails on both the card and the detail modal.
  function galleryHtml(p, variant) {
    if (!p || !p.images || p.images.length < 2) return "";
    var thumbs = p.images.map(function (im, i) {
      var src = imgSrc({ image: im });
      return '<button type="button" class="gb-thumb' + (i === 0 ? " is-active" : "") +
        '" data-gallery-src="' + esc(src) + '" aria-label="Photo ' + (i + 1) + '">' +
        '<img src="' + esc(src) + '" alt="" loading="lazy" /></button>';
    }).join("");
    return '<div class="gb-thumbs ' + variant + '">' + thumbs + "</div>";
  }
  function bindGallery(root) {
    $all("[data-gallery-src]", root).forEach(function (b) {
      b.onclick = function () {
        var wrap = b.parentNode;
        var scope = wrap && wrap.parentNode;
        if (!scope) return;
        var main = scope.querySelector(".gb-main");
        if (main) main.src = b.getAttribute("data-gallery-src");
        $all(".gb-thumb", wrap).forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
      };
    });
  }

  // ---------- i18n apply ----------
  function applyI18n() {
    $all("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $all("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    // Hero 主标题：按「·」切成独立词块。中文没有词间空格，浏览器会在任意字间折行
    // （曾出现「戰場急 / 救 · 戰術裝備」这种断词），这里让每个板块名不可分割，
    // 分隔点改由 CSS 的小金点绘制，整块再由 text-wrap: balance 均衡分行。
    var heroTitle = document.querySelector('.hero .display[data-i18n="hero_title"]');
    if (heroTitle) {
      var heroWords = t("hero_title").split(/\s*[·・|｜]\s*/).filter(function (w) { return w.trim(); });
      if (heroWords.length) {
        heroTitle.textContent = "";
        heroWords.forEach(function (w) {
          var s = document.createElement("span");
          s.className = "hero__word";
          s.textContent = w.trim();
          heroTitle.appendChild(s);
        });
      }
    }
    // Arabic needs a document-level RTL flip; lang attribute also drives the
    // script-specific font stacks in CSS. No page reload on language change.
    var meta = langMeta(), root = document.documentElement;
    root.lang = meta.html;
    root.dir = meta.dir || "ltr";
    root.setAttribute("data-gb-lang", lang);
    if (document.body) document.body.classList.toggle("is-rtl", meta.dir === "rtl");
    renderLangUI();
  }

  function setLang(l) {
    if (!LANGS.filter(function (x) { return x.id === l; }).length) return;
    lang = l;
    window.GUNBASE_STORE.setItem("gunbase_lang", l);
    closeLangMenu();
    applyI18n();
    renderTabs();
    renderGrid();
    renderCart();
    renderTrade();
    buildInquiryList();
    renderContact();
  }

  // ---------- language picker (topbar dropdown + hero shortcuts) ----------
  function closeLangMenu() {
    var pick = $("#langPick"); if (pick) pick.classList.remove("is-open");
    var btn = $("#langBtn"); if (btn) btn.setAttribute("aria-expanded", "false");
    var menu = $("#langMenu"); if (menu) menu.setAttribute("aria-hidden", "true");
  }
  function renderLangUI() {
    var meta = langMeta();
    var code = $("#langCode"); if (code) code.textContent = meta.label;
    var btn = $("#langBtn"); if (btn) btn.setAttribute("aria-label", t("lang_label"));
    var menu = $("#langMenu");
    if (menu) {
      menu.innerHTML = "";
      LANGS.forEach(function (m) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "langpick__opt" + (m.id === lang ? " is-active" : "");
        b.setAttribute("role", "option");
        b.setAttribute("aria-selected", m.id === lang ? "true" : "false");
        b.innerHTML = "<b dir=\"auto\">" + esc(m.label) + "</b><span dir=\"auto\">" + esc(m.name) + "</span><i class=\"tick\">✓</i>";
        b.onclick = function () { setLang(m.id); };
        menu.appendChild(b);
      });
    }
    var hero = $("#heroLangs");
    if (hero) {
      hero.innerHTML = "";
      LANGS.forEach(function (m) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "hero__langbtn" + (m.id === lang ? " is-active" : "");
        b.setAttribute("aria-pressed", m.id === lang ? "true" : "false");
        b.innerHTML = "<b dir=\"auto\">" + esc(m.label) + "</b><span dir=\"auto\">" + esc(m.name) + "</span>";
        b.onclick = function () { setLang(m.id); };
        hero.appendChild(b);
      });
    }
  }
  function bindLangPicker() {
    var btn = $("#langBtn"), pick = $("#langPick"), menu = $("#langMenu");
    if (!btn || !pick || !menu) return;
    btn.onclick = function (e) {
      e.stopPropagation();
      var open = !pick.classList.contains("is-open");
      pick.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      menu.setAttribute("aria-hidden", open ? "false" : "true");
    };
    document.addEventListener("click", function (e) {
      if (!pick.contains(e.target)) closeLangMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLangMenu();
    });
  }

  // Rough width estimate: one CJK glyph counts 1, a Latin letter about 0.55.
  // Above ~10 CJK-equivalents the label needs a smaller type size to stay on
  // two lines inside the category tile.
  function isLongCat(label) {
    var w = 0;
    for (var i = 0; i < label.length; i++) {
      w += /[\u3000-\u9fff\uff00-\uffef]/.test(label.charAt(i)) ? 1 : 0.55;
    }
    return w > 10;
  }

  // A long CJK category name is split into two nowrap chunks, so the tile breaks
  // at a word boundary instead of cutting 瞄准 / 镜 in half. Preference: the "、"
  // when it already sits past the first third, otherwise the next 及 / 与 / 和.
  function catNameHtml(label) {
    if (!isLongCat(label)) return esc(label);
    var cut = -1;
    var p = label.indexOf("\u3001");
    if (p >= 7) {
      cut = p + 1;
    } else if (p > 0) {
      for (var i = 6; i < label.length - 4; i++) {
        if ("\u53ca\u4e0e\u548c\u6216".indexOf(label.charAt(i)) > -1) { cut = i; break; }
      }
      if (cut < 0) cut = p + 1;
    } else {
      return esc(label);
    }
    return '<span class="nw">' + esc(label.slice(0, cut)) + "</span>" +
           '<span class="nw">' + esc(label.slice(cut)) + "</span>";
  }

  // ---------- category explorer (no "All Products" entry) ----------
  function renderTabs() {
    var tabs = $("#tabs");
    var counts = {};
    getProducts().forEach(function (p) { counts[p.category] = (counts[p.category] || 0) + 1; });
    // Empty categories are hidden; contact-only (Custom / OEM) always stays,
    // and upcoming ones stay visible with a SOON badge so buyers can see the
    // roadmap and send an inquiry before stock lands.
    var visible = CATS.filter(function (c) { return c.contactOnly || c.upcoming || counts[c.id]; });
    if (!visible.filter(function (c) { return c.id === activeCat; }).length) activeCat = defaultCat();
    var cc = $("#catCount");
    if (cc) cc.textContent = visible.length;
    tabs.innerHTML = "";
    visible.forEach(function (c, i) {
      var n = counts[c.id] || 0;
      // A category can be browsed through platform series instead of SKUs
      // (Firearm Parts lists weapon families, each with its own parts list).
      var sN = seriesOf(c.id).length;
      var badge = c.contactOnly ? t("cat_contact")
        : (n ? n + " " + t(n === 1 ? "cat_unit_one" : "cat_unit")
             : (sN ? sN + " " + t("sg_unit") : t("cat_soon")));
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cat" + (c.id === activeCat ? " is-active" : "");
      b.setAttribute("aria-pressed", c.id === activeCat ? "true" : "false");
      b.innerHTML =
        '<span class="cat__top">' +
          '<span class="cat__idx">' + (i < 9 ? "0" : "") + (i + 1) + "</span>" +
          '<span class="cat__num">' + esc(badge) + "</span>" +
        "</span>" +
        '<span class="cat__name' + (isLongCat(t(c.key)) ? " is-long" : "") + '">' + catNameHtml(t(c.key)) + "</span>" +
        '<span class="cat__desc">' + esc(t(c.descKey)) + "</span>" +
        '<span class="cat__go">' + esc(t("cat_explore")) + "</span>";
      b.onclick = function () {
        navPush();
        activeCat = c.id;
        activeSeries = null;
        if (window.location.hash) {
          try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) {}
        }
        renderTabs();
        renderGrid();
        // On small screens the category wall is tall - bring results into view.
        if (window.innerWidth < 760) {
          var bar = $(".toolbar");
          if (bar && bar.scrollIntoView) bar.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };
      tabs.appendChild(b);
    });
  }

  // ---------- platform series: second level under Firearm Parts ----------
  // An armorer buys by weapon family, not by part name: AR-15, AK, MP5, Glock.
  // The wall lists the families; opening one shows the parts filed under it
  // (products carry `series: "<id>"`; none are stocked yet, so the series page
  // opens the inquiry path instead of an empty grid).
  function seriesHit(s, q) {
    if (!q) return true;
    return (s.name.en + " " + s.name.zh + " " + s.aka + " " + s.id).toLowerCase().indexOf(q) !== -1;
  }
  function sgLabel(gid) {
    var g = SGROUPS.filter(function (x) { return x.id === gid; })[0];
    return g ? t(g.key) : gid;
  }
  function seriesCounts() {
    var m = {};
    getProducts().forEach(function (p) { if (p.series) m[p.series] = (m[p.series] || 0) + 1; });
    return m;
  }
  function seriesCard(s, idx, counts) {
    var n = counts[s.id] || 0;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "scard";
    // Only a stocked family carries a count badge: 49 identical "coming soon"
    // chips would be noise, and the wall header already says parts are being
    // stocked. A number here is a real signal, not decoration.
    b.innerHTML =
      '<span class="scard__top">' +
        '<span class="scard__idx">' + (idx < 9 ? "0" : "") + (idx + 1) + "</span>" +
        (n ? '<span class="scard__num">' + esc(n + " " + t("cat_unit")) + "</span>" : "") +
      "</span>" +
      '<span class="scard__name">' + esc(loc(s.name)) + "</span>" +
      '<span class="scard__aka">' + esc(s.aka) + "</span>" +
      '<span class="scard__go">' + esc(t("sg_go")) + "</span>";
    b.onclick = function () { openSeries(s.id); };
    return b;
  }
  // Grouped wall. `withGroups` prints the platform headings; a search hit list
  // is a flat run instead so it does not scatter across seven sections.
  function appendSeriesWall(grid, list, counts, withGroups) {
    var idx = 0;
    var groups = withGroups ? SGROUPS : [{ id: "" }];
    groups.forEach(function (g) {
      var items = withGroups ? list.filter(function (x) { return x.group === g.id; }) : list;
      if (!items.length) return;
      if (withGroups) {
        var head = document.createElement("div");
        head.className = "sgrid__group";
        head.innerHTML = '<span class="sgrid__gname">' + esc(t(g.key)) + "</span>" +
          '<span class="sgrid__gline"></span>' +
          '<span class="sgrid__gnum">' + items.length + "</span>";
        grid.appendChild(head);
      }
      items.forEach(function (x) { grid.appendChild(seriesCard(x, idx++, counts)); });
    });
  }
  function renderSeriesWall(grid) {
    var q = (searchTerm || "").toLowerCase();
    var list = seriesOf(activeCat).filter(function (s) { return seriesHit(s, q); });
    grid.classList.add("is-series");
    grid.innerHTML = "";
    appendSeriesWall(grid, list, seriesCounts(), true);
    return list;
  }
  function seriesBlock(list) {
    var wrap = document.createElement("div");
    wrap.className = "sgrid sgrid--inline";
    appendSeriesWall(wrap, list, seriesCounts(), false);
    return wrap;
  }
  // A family with no stocked SKU still has to answer "what can you make for
  // this gun?". The part categories for its platform become the visible shelf,
  // each one quoting by model, so the page never reads as an empty search.
  function partCard(name) {
    var d = document.createElement("div");
    d.className = "pcard";
    d.innerHTML = '<span class="pcard__name">' + esc(name) + "</span>" +
      '<span class="pcard__note">' + esc(t("sg_by_model")) + "</span>";
    return d;
  }
  function partGrid(names) {
    var g = document.createElement("div");
    g.className = "partsgrid";
    names.forEach(function (n) { g.appendChild(partCard(n)); });
    return g;
  }
  // A platform with a full parts set renders one titled shelf per assembly
  // (upper / bolt / lower / feed). Every other platform keeps the short
  // summary split out of sg_p_<group>.
  function buildPartTiles(series) {
    var set = (series && series.parts) ? (window.GUNBASE_PARTSETS || {})[series.parts] : null;
    if (set && set.groups) {
      var wrap = document.createElement("div");
      wrap.className = "partsets";
      set.groups.forEach(function (grp) {
        var sec = document.createElement("section");
        sec.className = "pset";
        var h = document.createElement("h4");
        h.className = "pset__title";
        h.innerHTML = esc(t(grp.key)) + '<span class="pset__n">' + grp.items.length + "</span>";
        sec.appendChild(h);
        sec.appendChild(partGrid(grp.items.map(function (k) { return t("pr_" + k); })));
        wrap.appendChild(sec);
      });
      return wrap;
    }
    var names = t("sg_p_" + (series ? series.group : "")).split("\u00b7")
      .map(function (x) { return x.trim(); })
      .filter(function (x) { return !!x; });
    return partGrid(names);
  }
  function seriesInquiryMail(s) {
    var subject = t("sg_inq_subject") + loc(s.name);
    var body = t("sg_inq_body")
      .replace(/\{series\}/g, loc(s.name))
      .replace(/\{aka\}/g, s.aka);
    return "mailto:" + CFG.sellerEmail +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }
  function seriesInquiryWa(s) {
    return waLink(t("sg_inq_subject") + loc(s.name) + " / " + s.aka);
  }
  function openSeries(id) {
    navPush();
    activeSeries = normSeries(id);
    try {
      history.replaceState(null, "", "#" + activeCat + (activeSeries ? "/" + activeSeries : ""));
    } catch (e) {}
    renderGrid();
    var bar = $(".toolbar");
    // Only on phones does the wall sit far enough below to need the jump.
    if (bar && bar.scrollIntoView && window.innerWidth < 760) {
      try { bar.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
    }
  }
  function seriesHeadEl() { return $("#seriesHead"); }
  function partsSetOf(s) {
    return (s && s.parts) ? (window.GUNBASE_PARTSETS || {})[s.parts] || null : null;
  }
  function partsTotal(s) {
    var set = partsSetOf(s);
    if (!set || !set.groups) return 0;
    return set.groups.reduce(function (a, g) { return a + g.items.length; }, 0);
  }
  // Headline "compatible parts" line: assemblies for a full parts set,
  // otherwise the short summary shared by every platform in the group.
  function partsLine(s) {
    var set = partsSetOf(s);
    if (set && set.groups) {
      return set.groups.map(function (g) { return t(g.key); }).join(" \u00b7 ");
    }
    return t("sg_p_" + (s ? s.group : ""));
  }
  function renderSeriesHead(s) {
    var el = seriesHeadEl();
    if (!el) return;
    if (!s) { el.hidden = true; el.innerHTML = ""; return; }
    var n = seriesCounts()[s.id] || 0;
    var pt = partsTotal(s);
    el.hidden = false;
    el.className = "serieshead";
    el.innerHTML =
      '<button type="button" class="shead__back">\u2190 ' + esc(t("sg_all")) + "</button>" +
      '<div class="shead">' +
        '<div class="shead__main">' +
          '<p class="shead__eyebrow">' + esc(sgLabel(s.group)) + "</p>" +
          '<h3 class="shead__title">' + esc(loc(s.name)) + "</h3>" +
          '<p class="shead__aka">' + esc(s.aka) + "</p>" +
          '<p class="shead__parts"><b>' + esc(t("sg_parts")) + "</b><span>" + esc(partsLine(s)) + "</span></p>" +
        "</div>" +
        '<div class="shead__side">' +
          '<span class="shead__soon">' + esc(n
            ? n + " " + t("cat_unit")
            : (pt ? pt + " " + t("sg_part_cats") : t("sg_soon"))) + "</span>" +
          '<a class="btn btn--sm btn--accent" href="' + esc(seriesInquiryMail(s)) + '">' + esc(t("sg_inquiry")) + "</a>" +
          (CFG.whatsapp
            ? '<a class="btn btn--sm btn--ghost" target="_blank" rel="noopener" href="' + esc(seriesInquiryWa(s)) + '">WhatsApp</a>'
            : "") +
        "</div>" +
      "</div>" +
      '<p class="shead__note">' + esc(t("sg_note")) + "</p>";
    var back = el.querySelector(".shead__back");
    if (back) back.onclick = function () { openSeries(null); };
  }
  function renderWallHead(cur) {
    var el = seriesHeadEl();
    if (!el) return;
    el.hidden = false;
    el.className = "serieshead serieshead--wall";
    el.innerHTML =
      '<div class="shead__main">' +
        '<p class="shead__eyebrow">PLATFORM SERIES</p>' +
        '<h3 class="shead__title">' + esc(cur ? t(cur.key) : "") + "</h3>" +
        '<p class="shead__hint">' + esc(t("sg_hint")) + "</p>" +
      "</div>";
  }

  // ---------- Upcoming category placeholder ----------
  // Rendered for categories that exist in the roadmap but have no SKU yet.
  function buildSoonCard(c) {
    var el = document.createElement("div");
    el.className = "card card--soon";
    el.innerHTML =
      '<div class="card__media">' +
        '<div class="card__ph">' + crosshairSVG() + "</div>" +
        '<span class="card__soon-badge">' + esc(t("cat_soon")) + "</span>" +
      "</div>" +
      '<div class="card__body">' +
        '<div class="card__name">' + esc(t(c.key)) + "</div>" +
        '<div class="card__sku">' + esc(t("cat_soon_note")) + "</div>" +
        '<div class="card__meta"><span>' + esc(t("price_private")) + "</span></div>" +
      "</div>";
    return el;
  }

  // ---------- Custom / OEM lead card: direct contact window ----------
  // Shown as the first card when the "custom" tab is active. It is a contact
  // entry point, not a sellable product, so it never enters the inquiry cart.
  function buildCustomCard() {
    var wa = String(CFG.whatsapp || "").replace(/\D/g, "");
    var email = CFG.sellerEmail;
    var el = document.createElement("div");
    el.className = "card custom-card";
    var points = t("custom_card_points").split("|").map(function (s) {
      return "<li>" + esc(s.trim()) + "</li>";
    }).join("");
    var waRow = wa
      ? '<span>WhatsApp&nbsp; <a href="' + waLink(t("custom_prefill")) + '" target="_blank" rel="noopener">+' + esc(wa) + "</a></span>"
      : "";
    var waBtn = wa
      ? '<a class="btn btn--sm btn--accent" href="' + waLink(t("custom_prefill")) + '" target="_blank" rel="noopener">' + esc(t("custom_btn_wa")) + "</a>"
      : "";
    el.innerHTML =
      '<div class="custom-card__head">' +
        '<span class="custom-card__tag">' + esc(t("custom_card_tag")) + "</span>" +
        '<span class="custom-card__cat">' + esc(t("cat_custom")) + "</span>" +
      "</div>" +
      '<div class="custom-card__body">' +
        "<h3>" + esc(t("custom_card_title")) + "</h3>" +
        "<p>" + esc(t("custom_card_text")) + "</p>" +
        "<ul>" + points + "</ul>" +
        '<div class="custom-card__direct">' +
          "<b>" + esc(t("custom_card_direct")) + "</b>" + waRow +
          '<span>Email&nbsp; <a href="mailto:' + esc(email) + '">' + esc(email) + "</a></span>" +
        "</div>" +
        '<div class="custom-card__actions">' + waBtn +
          '<a class="btn btn--sm" href="mailto:' + esc(email) + "?subject=" + encodeURIComponent(CFG.inquirySubjectPrefix + "Custom / OEM Inquiry") + '">' + esc(t("custom_btn_email")) + "</a>" +
          '<button class="btn btn--sm btn--ghost" type="button" data-custom="form">' + esc(t("custom_btn_form")) + "</button>" +
          '<button class="btn btn--sm btn--ghost" type="button" data-custom="contact">' + esc(t("custom_btn_contact")) + "</button>" +
        "</div>" +
      "</div>";

    var formBtn = el.querySelector('[data-custom="form"]');
    if (formBtn) formBtn.onclick = function () {
      var msg = $("#inquiryForm") && $("#inquiryForm").querySelector('[name="message"]');
      if (msg && !msg.value.trim()) msg.value = t("custom_prefill");
      var sec = $("#inquiry");
      if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      onInquiryListShow();
    };
    var contactBtn = el.querySelector('[data-custom="contact"]');
    if (contactBtn) contactBtn.onclick = function () {
      var sec = $("#contact");
      if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    return el;
  }

  // ---------- product grid ----------
  // A photo-less item is pushed to the bottom of its OWN category, not to the
  // bottom of the whole catalog. Grouping is stable: category order and the
  // original order inside each bucket are both preserved. This only affects
  // display order — the data files, JSON-LD and cart IDs stay untouched.
  function hasPhoto(p) {
    if (imgSrc(p)) return true;
    if (p.images && p.images.length && imgSrc({ image: p.images[0] })) return true;
    return false;
  }
  function noPhotoLast(list) {
    var order = [], groups = {};
    list.forEach(function (p) {
      var k = p.category || "other";
      if (!groups[k]) { groups[k] = { photo: [], plain: [] }; order.push(k); }
      groups[k][hasPhoto(p) ? "photo" : "plain"].push(p);
    });
    var out = [];
    order.forEach(function (k) { out = out.concat(groups[k].photo, groups[k].plain); });
    return out;
  }

  function renderGrid() {
    var grid = $("#grid");
    var searching = !!searchTerm;
    var cur = CATS.filter(function (c) { return c.id === activeCat; })[0];
    // A series is only meaningful inside its own category.
    if (!seriesOf(activeCat).length) activeSeries = null;
    if (activeSeries && !seriesById(activeSeries)) activeSeries = null;

    // Firearm Parts opens on the platform wall: rifle / SMG / sniper / shotgun /
    // launcher / machine gun / pistol, each drilling into its own parts list.
    if (!searching && seriesOf(activeCat).length && !activeSeries) {
      var shown = renderSeriesWall(grid);
      renderWallHead(cur);
      $("#count").textContent = shown.length + " " + t("sg_unit");
      $("#noResult").style.display = shown.length ? "none" : "block";
      return;
    }
    var curSeries = activeSeries ? seriesById(activeSeries) : null;
    if (!searching && curSeries) renderSeriesHead(curSeries);
    else renderSeriesHead(null);

    var list = getProducts();
    // Browsing is category-by-category (no "All Products" view). Searching is
    // the one exception: it spans every category so a keyword is never lost.
    if (!searching) list = list.filter(function (p) {
      if (p.category !== activeCat) return false;
      if (activeSeries && p.series !== activeSeries) return false;
      return true;
    });
    if (searching) {
      var q = searchTerm.toLowerCase();
      list = list.filter(function (p) {
        var hay = (p.name.en + " " + p.name.zh + " " + p.sku + " " + p.desc.en + " " + p.desc.zh).toLowerCase();
        return hay.indexOf(q) !== -1;
      });
    }
    // A keyword often names a weapon family rather than a part ("Glock", "AK"):
    // show the matching series above the results instead of a dead end.
    var hitSeries = searching
      ? SERIES.filter(function (x) { return seriesHit(x, searchTerm.toLowerCase()); })
      : [];
    list = noPhotoLast(list);
    grid.classList.remove("is-series");
    grid.innerHTML = "";
    if (hitSeries.length) grid.appendChild(seriesBlock(hitSeries));
    if (!searching && curSeries && !list.length) grid.appendChild(buildPartTiles(curSeries));
    var showCustom = !searching && (activeCat === "custom");
    if (showCustom) grid.appendChild(buildCustomCard());
    var catName = searching ? t("cat_search")
      : (curSeries ? loc(curSeries.name) : (cur ? t(cur.key) : ""));
    var bits = [];
    if (list.length) bits.push(list.length + " " + t("result_count"));
    if (hitSeries.length) bits.push(hitSeries.length + " " + t("sg_unit"));
    var cntTxt = bits.length
      ? bits.join(" \u00b7 ")
      : (curSeries ? t("sg_by_model") : (cur && cur.upcoming ? t("cat_soon") : "0 " + t("result_count")));
    $("#count").textContent = catName + (catName ? " / " : "") + (showCustom
      ? (list.length ? t("custom_count") + " - " + list.length + " " + t("result_count") : t("custom_count"))
      : cntTxt);
    // A series page always shows its parts shelf, so it never counts as empty.
    $("#noResult").style.display = (list.length || showCustom || hitSeries.length
      || curSeries || (cur && cur.upcoming)) ? "none" : "block";

    // Upcoming category with no stock yet: keep the shelf occupied with one
    // "stocking" card instead of an empty page, so the inquiry path stays open.
    if (!searching && cur && cur.upcoming && !list.length) {
      grid.appendChild(buildSoonCard(cur));
    }

    list.forEach(function (p) {
      var card = document.createElement("div");
      card.className = "card" + (p.comingSoon ? " card--soon" : "");
      var mediaInner = imgSrc(p)
        ? '<img class="gb-main" src="' + esc(imgSrc(p)) + '" alt="' + esc(catLabel(p.category) + " — " + loc(p.name)) + '" loading="lazy" onerror="gbImgErr(this)" />'
        : '<div class="card__ph">' + crosshairSVG() + '</div>';
      var media =
        '<div class="card__media">' + mediaInner +
          galleryHtml(p, "gb-thumbs--card") +
          wmHtml(p) +
          '<span class="card__cat">' + esc(catShort(p.category)) + '</span>' +
          (p.comingSoon ? '<span class="card__soon-badge">' + t("coming_soon") + '</span>' : '') +
        '</div>';
      var priceHtml = "";
      if (!CFG.showPrice) {
        // Prices are intentionally not published. Show a clear "private
        // negotiation" cue instead of an empty slot so buyers know what to do.
        priceHtml = '<span class="card__price card__price--private">' + t("price_private") + "</span>";
      } else if (p.price > 0) {
        priceHtml = '<span class="card__price">' + CFG.currency + " " + p.price + "</span>";
      } else {
        priceHtml = '<span>' + t("quote_on_request") + "</span>";
      }
      card.innerHTML =
        media +
        '<div class="card__body">' +
          '<div class="card__name">' + esc(loc(p.name)) + (sub(p.name) ? '<span class="card__name_zh">' + esc(sub(p.name)) + "</span>" : "") + "</div>" +
          '<div class="card__sku">' + t("field_sku") + ": " + esc(p.sku) + "</div>" +
          '<div class="card__meta">' +
            "<div><b>" + t("field_moq") + "</b>" + p.moq + "</div>" +
            (priceHtml ? "<div>" + priceHtml + "</div>" : "") +
          "</div>" +
          (p.comingSoon
            ? '<div class="card__soon">' + t("coming_soon") + '</div>'
            : '<div class="card__actions">' +
                '<button class="btn btn--sm" data-add="' + esc(p.id) + '">' + t("add_to_inquiry") + "</button>" +
                '<button class="btn btn--sm btn--ghost" data-detail="' + esc(p.id) + '">' + t("view_details") + "</button>" +
              '</div>') +
        "</div>";
      grid.appendChild(card);
    });

    $all("[data-add]", grid).forEach(function (b) {
      b.onclick = function () { addToCart(b.getAttribute("data-add")); };
    });
    $all("[data-detail]", grid).forEach(function (b) {
      b.onclick = function () { openDetail(findProduct(b.getAttribute("data-detail"))); };
    });
    bindGallery(grid);
  }

  // ---------- private pricing negotiation (no public price) ----------
  // No price figure is ever rendered. These helpers build pre-filled direct
  // contact links so a buyer can start a confidential pricing discussion.
  function pricingMail(p) {
    var subject = t("price_talk_subject") + p.sku + " - " + loc(p.name);
    var zhName = lang === "zh-TW" ? toHant(p.name.zh) : p.name.zh;
    var body = t("price_talk_body")
      .replace(/\{sku\}/g, p.sku)
      .replace(/\{name\}/g, p.name.en + (zhName ? " / " + zhName : ""));
    return "mailto:" + CFG.sellerEmail +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }
  function pricingWa(p) {
    var msg = t("wa_pricing_msg")
      .replace(/\{sku\}/g, p.sku)
      .replace(/\{name\}/g, loc(p.name));
    return waLink(msg);
  }
  function pricingBlock(p) {
    if (CFG.showPrice) return "";
    return '<div class="detail__pricing">' +
      '<h4>' + t("price_private_title") + '</h4>' +
      '<p>' + t("price_private_hint") + '</p>' +
      '<div class="detail__pricing-actions">' +
        '<a class="btn btn--sm btn--accent" href="' + esc(pricingMail(p)) + '">' + t("price_talk_btn") + '</a>' +
        (CFG.whatsapp
          ? '<a class="btn btn--sm btn--ghost" target="_blank" rel="noopener" href="' + esc(pricingWa(p)) + '">' + t("price_talk_wa") + '</a>'
          : '') +
      '</div></div>';
  }

  // ---------- product detail modal ----------
  function openDetail(p) {
    if (!p || p.comingSoon) return;
    var body = $("#detailBody");
    if (!body) return;
    var media = imgSrc(p)
      ? '<img class="gb-main" src="' + esc(imgSrc(p)) + '" alt="' + esc(catLabel(p.category) + " — " + loc(p.name)) + '" onerror="gbImgErr(this)" />'
      : '<div class="detail__ph">' + crosshairSVG(120) + '</div>';
    // Structured records (features + specTable) are hand-extracted from the
    // source document: one row per spec, one bullet per feature. Products
    // without them fall back to the old key-specs paragraph.
    var feat = pickLangField(p, "features");
    var tbl = pickLangField(p, "specTable");
    var featHtml = (feat && feat.length)
      ? '<div class="detail__block"><h4>' + t("detail_highlights") + '</h4><ul class="featlist">' +
        feat.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul></div>'
      : "";
    var tblHtml = (tbl && tbl.length)
      ? '<div class="detail__block"><h4>' + t("detail_specs") + '</h4><table class="spectbl"><tbody>' +
        tbl.map(function (r) {
          return "<tr><th>" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>";
        }).join("") + '</tbody></table></div>'
      : "";
    var enSpec = (p.specs && p.specs.en) ? p.specs.en : "";
    var zhSpec = (p.specs && p.specs.zh)
      ? (lang === "zh-TW" ? toHant(p.specs.zh) : p.specs.zh) : "";
    var specHtml = "";
    if (!tblHtml) {
      if (enSpec) {
        specHtml += '<div class="detail__block"><h4>' + t("field_specs") + " / " + t("specs_key") + '</h4><p>' +
          esc(enSpec).replace(/\|/g, " · ") + '</p></div>';
      }
      if (zhSpec) {
        specHtml += '<div class="detail__block"><h4>' + t("specs_zh_full") + '</h4><p class="detail__spec_zh">' +
          esc(zhSpec).replace(/\n/g, "<br>") + '</p></div>';
      }
    }
    body.innerHTML =
      '<div class="detail">' +
      '<div class="detail__media">' + media + galleryHtml(p, "gb-thumbs--detail") + wmHtml(p) + '<span class="card__cat">' + esc(catShort(p.category)) + '</span></div>' +
      '<div class="detail__info">' +
        '<h3 class="detail__name">' + esc(loc(p.name)) +
          (sub(p.name) ? '<span class="card__name_zh">' + esc(sub(p.name)) + '</span>' : "") + '</h3>' +
        '<div class="detail__sku">' + t("field_sku") + ": " + esc(p.sku) + "　·　" + t("field_moq") + ": " + (p.moq || "—") + '</div>' +
        (loc(p.desc) ? '<p class="detail__desc">' + esc(loc(p.desc)) + '</p>' : '') +
        featHtml +
        tblHtml +
        specHtml +
        pricingBlock(p) +
        '<button class="btn" data-add="' + esc(p.id) + '" style="margin-top:16px">' + t("add_to_inquiry") + '</button>' +
      '</div>' +
      '</div>';
    body.scrollTop = 0;
    var addBtn = body.querySelector('[data-add]');
    if (addBtn) addBtn.onclick = function () { addToCart(p.id); closeDetail(); };
    bindGallery(body);
    $("#detailModal").classList.add("open");
  }
  function closeDetail() { var m = $("#detailModal"); if (m) m.classList.remove("open"); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---------- cart ----------
  function addToCart(id) {
    var p = findProduct(id);
    if (!p || p.comingSoon) return;
    var it = cart.filter(function (x) { return x.id === id; })[0];
    if (it) it.qty += 1; else cart.push({ id: id, qty: 1 });
    saveCart();
    renderCart();
    buildInquiryList();
    toast(t("added"));
  }
  function setQty(id, qty) {
    qty = parseInt(qty, 10);
    if (isNaN(qty) || qty < 1) qty = 1;
    var it = cart.filter(function (x) { return x.id === id; })[0];
    if (it) it.qty = qty;
    saveCart(); renderCart(); buildInquiryList();
  }
  function removeFromCart(id) {
    cart = cart.filter(function (x) { return x.id !== id; });
    saveCart(); renderCart(); buildInquiryList();
  }
  function clearCart() {
    cart = []; saveCart(); renderCart(); buildInquiryList();
  }

  function renderCart() {
    var body = $("#drawerBody");
    var total = cartTotalQty();
    var badge = $("#cartBadge");
    if (total > 0) { badge.style.display = "flex"; badge.textContent = total; }
    else badge.style.display = "none";
    $("#cartTotal").textContent = total;

    if (!cart.length) {
      body.innerHTML = '<div class="drawer__empty">' + t("cart_empty") + "</div>";
      return;
    }
    body.innerHTML = "";
    cart.forEach(function (it) {
      var p = findProduct(it.id);
      if (!p) return;
      var row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML =
        '<div><div class="cart-item__name">' + esc(loc(p.name)) + "</div>" +
        '<div class="cart-item__sku">' + esc(p.sku) + "</div></div>" +
        '<div class="cart-item__right">' +
          '<div class="qty">' +
            '<button data-dec="' + esc(p.id) + '">−</button>' +
            '<input type="number" min="1" value="' + it.qty + '" data-qty="' + esc(p.id) + '" />' +
            '<button data-inc="' + esc(p.id) + '">+</button>' +
          "</div>" +
          '<button class="cart-item__remove" data-rm="' + esc(p.id) + '">' + t("cart_remove") + "</button>" +
        "</div>";
      body.appendChild(row);
    });
    $all("[data-dec]", body).forEach(function (b) { b.onclick = function () { var it = cart.filter(function (x){return x.id===b.getAttribute("data-dec");})[0]; setQty(b.getAttribute("data-dec"), (it?it.qty:1)-1); }; });
    $all("[data-inc]", body).forEach(function (b) { b.onclick = function () { var it = cart.filter(function (x){return x.id===b.getAttribute("data-inc");})[0]; setQty(b.getAttribute("data-inc"), (it?it.qty:1)+1); }; });
    $all("[data-qty]", body).forEach(function (inp) { inp.onchange = function () { setQty(inp.getAttribute("data-qty"), inp.value); }; });
    $all("[data-rm]", body).forEach(function (b) { b.onclick = function () { removeFromCart(b.getAttribute("data-rm")); }; });
  }

  // inquiry form product list (mirrors cart)
  function buildInquiryList() {
    var ul = $("#inquiryList");
    if (!ul) return;
    ul.innerHTML = "";
    if (!cart.length) {
      var li = document.createElement("li");
      li.style.color = "var(--muted)";
      li.textContent = t("cart_empty");
      ul.appendChild(li);
      return;
    }
    cart.forEach(function (it) {
      var p = findProduct(it.id);
      if (!p) return;
      var li = document.createElement("li");
      li.innerHTML = "<span>" + esc(loc(p.name)) + " · " + esc(p.sku) + "</span><span>×" + it.qty + "</span>";
      ul.appendChild(li);
    });
  }

  // ---------- trade term radios ----------
  function renderTrade() {
    var row = $("#tradeRow");
    if (!row) return;
    row.innerHTML = "";
    CFG.tradeTerms.methods.forEach(function (m) {
      var key = m === "FOB" ? "trade_fob" : (m === "EXW" ? "trade_exw" : null);
      var label = document.createElement("label");
      label.className = "radio";
      label.innerHTML = '<input type="radio" name="trade" value="' + m + '" /> ' + (key ? t(key) : m);
      row.appendChild(label);
    });
    // hint
    var hint = document.createElement("div");
    hint.style.cssText = "width:100%;font-size:12px;color:var(--muted);font-weight:600";
    hint.textContent = t("trade_hint");
    row.appendChild(hint);
  }

  // ---------- contact section & WhatsApp ----------
  function waLink(text) {
    var msg = text || t("wa_greeting");
    return "https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent(msg);
  }
  function renderContact() {
    var emailEl = $("#contactEmailText");
    if (!emailEl) return;
    emailEl.textContent = CFG.sellerEmail;
    $("#contactEmailBtn").href = "mailto:" + CFG.sellerEmail + "?subject=" + encodeURIComponent(CFG.inquirySubjectPrefix + "General Inquiry");
    $("#contactCompany").textContent = loc(CFG.companyFull);
    $("#contactAddress").textContent = loc(CFG.address);
    $("#contactHours").textContent = t("contact_hours_val");
    var wa = String(CFG.whatsapp || "").replace(/\D/g, "");
    var waCard = $("#contactWaCard");
    var waFab = $("#waBtn");
    if (wa) {
      waCard.style.display = "";
      $("#contactWaNumber").textContent = "+" + wa;
      $("#contactWaBtn").href = waLink();
      waFab.style.display = "flex";
      waFab.href = waLink();
    } else {
      waCard.style.display = "none";
      waFab.style.display = "none";
    }
  }
  function copyEmail() {
    var email = CFG.sellerEmail;
    var done = function () { toast(t("contact_copied")); };
    var fallback = function () {
      var ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done).catch(fallback);
    } else fallback();
  }
  function openWhatsApp() {
    if (!lastInquiry || !CFG.whatsapp) return;
    window.open(waLink(emailBody(lastInquiry)), "_blank");
  }

  // ---------- form submit ----------
  function validate() {
    var ok = true;
    var form = $("#inquiryForm");
    ["company", "contact", "email", "phone", "country"].forEach(function (n) {
      var input = form.querySelector('[name="' + n + '"]');
      var field = input.closest(".field");
      field.classList.remove("invalid");
      var v = input.value.trim();
      if (!v) { field.classList.add("invalid"); ok = false; }
      if (n === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { field.classList.add("invalid"); ok = false; }
    });
    // cart — allow a general inquiry without products if the client wrote a message
    var msgVal = (form.querySelector('[name="message"]').value || "").trim();
    $("#cartErr").textContent = t("req_cart_or_msg");
    $("#cartErr").style.display = (cart.length || msgVal) ? "none" : "block";
    if (!cart.length && !msgVal) ok = false;
    // trade
    var trade = form.querySelector('input[name="trade"]:checked');
    var tradeField = form.querySelector("#tradeRow").closest(".field");
    tradeField.classList.remove("invalid");
    if (!trade) { tradeField.classList.add("invalid"); ok = false; }
    return ok ? { trade: trade.value } : null;
  }

  function buildInquiry() {
    var form = $("#inquiryForm");
    var fd = new FormData(form);
    var items = cart.map(function (it) {
      var p = findProduct(it.id);
      if (!p) return null;
      return { sku: p.sku, name: p.name, qty: it.qty, price: p.price };
    }).filter(Boolean);
    var tradeEl = form.querySelector('input[name="trade"]:checked');
    return {
      company: (fd.get("company") || "").trim(),
      contact: (fd.get("contact") || "").trim(),
      email: (fd.get("email") || "").trim(),
      phone: (fd.get("phone") || "").trim(),
      country: (fd.get("country") || "").trim(),
      delivery: (fd.get("delivery") || "").trim(),
      trade: tradeEl ? tradeEl.value : "",
      message: (fd.get("message") || "").trim(),
      items: items,
      date: new Date().toISOString()
    };
  }

  function onInquiryListShow() { buildInquiryList(); }

  function handleSubmit(e) {
    e.preventDefault();
    var v = validate();
    if (!v) {
      // scroll to first invalid
    var bad = $(".field.invalid");
    if (bad && bad.scrollIntoView) bad.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    lastInquiry = buildInquiry();
    var n = lastInquiry.items.reduce(function (s, x) { return s + x.qty; }, 0);
    $("#modalSummary").textContent =
      lastInquiry.company + " · " + n + " " + t("result_count") + " · " + lastInquiry.trade;
    openModal();
  }

  // ---------- email / print ----------
  function emailBody(inq) {
    var L = function (k) { return t(k); };
    var lines = [];
    lines.push(L("email_header"));
    lines.push("");
    lines.push(L("f_company") + ": " + inq.company);
    lines.push(L("f_contact") + ": " + inq.contact);
    lines.push(L("f_email") + ": " + inq.email);
    lines.push(L("f_phone") + ": " + inq.phone);
    lines.push(L("f_country") + ": " + inq.country);
    lines.push(L("f_trade") + ": " + inq.trade);
    if (inq.delivery) lines.push(L("f_delivery") + ": " + inq.delivery);
    lines.push("");
    lines.push(L("f_products") + ":");
    inq.items.forEach(function (it) {
      var line = "  - " + it.sku + " | " + loc(it.name) + " | Qty: " + it.qty;
      if (CFG.showPrice) line += (it.price > 0 ? " | " + CFG.currency + " " + it.price : " | " + L("quote_on_request"));
      lines.push(line);
    });
    if (inq.message) { lines.push(""); lines.push(L("f_message") + ": " + inq.message); }
    lines.push("");
    if (!CFG.showPrice) {
      lines.push("--- " + L("price_private_title") + " ---");
      lines.push(L("price_mail_note"));
      lines.push("");
    }
    lines.push("--- " + L("terms_title") + " ---");
    lines.push(L("terms_deposit"));
    lines.push(L("terms_balance"));
    lines.push(L("terms_methods"));
    return lines.join("\n");
  }

  function openEmail() {
    if (!lastInquiry) return;
    var subject = CFG.inquirySubjectPrefix + lastInquiry.company;
    var body = emailBody(lastInquiry);
    var href = "mailto:" + CFG.sellerEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    window.location.href = href;
  }

  function printPdf() {
    if (!lastInquiry) return;
    var inq = lastInquiry;
    var priceCol = !!CFG.showPrice;
    var rows = inq.items.map(function (it) {
      var nm = loc(it.name), sb = sub(it.name);
      var cells = "<td>" + esc(it.sku) + "</td><td>" + esc(nm) + (sb ? "<br><small>" + esc(sb) + "</small>" : "") + "</td><td style='text-align:center'>" + it.qty + "</td>";
      if (priceCol) cells += "<td>" + (it.price > 0 ? CFG.currency + " " + it.price : t("quote_on_request")) + "</td>";
      return "<tr>" + cells + "</tr>";
    }).join("");
    var html =
      "<!doctype html><html><head><meta charset='utf-8'><title>GunBase Inquiry</title>" +
      "<style>body{font-family:Arial,'PingFang SC',sans-serif;color:#111;max-width:760px;margin:24px auto;padding:0 16px}" +
      "h1{font-size:22px;letter-spacing:.05em;text-transform:uppercase;margin:0}" +
      ".sub{color:#666;font-size:12px;letter-spacing:.2em;text-transform:uppercase}" +
      ".bar{height:4px;background:#0e0e0e;margin:10px 0 20px}" +
      "table{width:100%;border-collapse:collapse;margin-top:14px;font-size:13px}" +
      "th,td{border:1px solid #ccc;padding:8px;text-align:left}th{background:#0e0e0e;color:#fff;text-transform:uppercase;font-size:11px;letter-spacing:.05em}" +
      ".info{display:grid;grid-template-columns:1fr 1fr;gap:6px 24px;font-size:14px;margin-top:10px}" +
      ".info b{display:block;font-size:11px;color:#666;text-transform:uppercase;letter-spacing:.04em}" +
      ".terms{margin-top:20px;font-size:13px;background:#f4f3ef;padding:14px;border-left:4px solid #c0392b}" +
      "@media print{body{margin:0}}</style></head><body>" +
      "<div class='sub'>" + esc(loc(CFG.company)) + "</div>" +
      "<h1>" + esc(t("inquiry_doc_title")) + "</h1><div class='bar'></div>" +
      "<div class='info'>" +
        "<div><b>" + t("f_company") + "</b>" + esc(inq.company) + "</div>" +
        "<div><b>" + t("f_contact") + "</b>" + esc(inq.contact) + "</div>" +
        "<div><b>" + t("f_email") + "</b>" + esc(inq.email) + "</div>" +
        "<div><b>" + t("f_phone") + "</b>" + esc(inq.phone) + "</div>" +
        "<div><b>" + t("f_country") + "</b>" + esc(inq.country) + "</div>" +
        "<div><b>" + t("f_trade") + "</b>" + esc(inq.trade) + "</div>" +
        (inq.delivery ? "<div><b>" + t("f_delivery") + "</b>" + esc(inq.delivery) + "</div>" : "") +
      "</div>" +
      "<table><thead><tr><th>" + t("field_sku") + "</th><th>" + t("f_products") + "</th><th style='text-align:center'>" + t("cart_qty") + "</th>" +
        (priceCol ? "<th>" + t("field_unit_price") + "</th>" : "") + "</tr></thead><tbody>" + rows + "</tbody></table>" +
      (inq.message ? "<p style='margin-top:14px'><b>" + t("f_message") + ":</b> " + esc(inq.message) + "</p>" : "") +
      (!priceCol ? "<div class='terms' style='border-left-color:#c9841a'><b>" + t("price_private_title") + "</b><br>" + t("price_mail_note") + "</div>" : "") +
      "<div class='terms'><b>" + t("terms_title") + "</b><br>" + t("terms_deposit") + "<br>" + t("terms_balance") + "<br>" + t("terms_methods") + "</div>" +
      "<p style='margin-top:18px;color:#888;font-size:11px'>" + esc(inq.date) + "</p>" +
      "</body></html>";
    var w = window.open("", "_blank");
    if (!w) { alert("Popup blocked. Please allow popups to save the PDF."); return; }
    w.document.open(); w.document.write(html); w.document.close();
    setTimeout(function () { w.focus(); w.print(); }, 350);
  }

  // ---------- drawer / modal ----------
  function openDrawer() { $("#drawer").classList.add("open"); $("#drawerMask").classList.add("open"); }
  function closeDrawer() { $("#drawer").classList.remove("open"); $("#drawerMask").classList.remove("open"); }
  function openModal() { $("#modal").classList.add("open"); }
  function closeModal() { $("#modal").classList.remove("open"); }

  // ---------- toast ----------
  function toast(msg) {
    var el = document.createElement("div");
    el.textContent = msg;
    el.style.cssText = "position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:var(--panel-3);color:var(--ink);padding:11px 20px;font-weight:700;font-size:13px;letter-spacing:.04em;z-index:95;border:1px solid var(--line);border-radius:8px;box-shadow:var(--shadow)";
    document.body.appendChild(el);
    setTimeout(function () { el.style.transition = "opacity .3s"; el.style.opacity = "0"; }, 900);
    setTimeout(function () { el.remove(); }, 1250);
  }

  // ---------- PWA install ----------
  var deferredPrompt = null;
  function showInstall() {
    if (window.GUNBASE_STORE.getItem("gunbase_installed")) return;
    $("#installBar").classList.add("show");
  }

  // ---------- in-app back (the ‹ FAB beside Update) ----------
  // Category and series navigation write the hash with history.replaceState(),
  // so the browser's own back button would leave the site. Keep a small
  // trail instead: series -> series wall -> default category -> previous page.
  var navStack = [];
  function navSnapshot() {
    return { cat: activeCat, series: activeSeries, y: window.pageYOffset || 0 };
  }
  function navPush() {
    var cur = navSnapshot();
    var last = navStack[navStack.length - 1];
    if (last && last.cat === cur.cat && last.series === cur.series) return;
    navStack.push(cur);
    if (navStack.length > 40) navStack.shift();
  }
  function navRestore(s) {
    var known = CATS.filter(function (c) { return c.id === s.cat; }).length;
    activeCat = known ? s.cat : defaultCat();
    activeSeries = normSeries(s.series);
    try {
      history.replaceState(null, "", activeCat
        ? "#" + activeCat + (activeSeries ? "/" + activeSeries : "")
        : window.location.pathname + window.location.search);
    } catch (e) {}
    renderTabs();
    renderGrid();
    try { window.scrollTo(0, s.y || 0); } catch (e) {}
  }
  function goBack() {
    var target = null;
    while (navStack.length) {
      var s = navStack.pop();
      if (s.cat !== activeCat || s.series !== activeSeries) { target = s; break; }
    }
    if (!target) {
      // Deep link or first visit: walk up one catalog level instead.
      if (activeSeries) target = { cat: activeCat, series: null, y: 0 };
      else if (activeCat !== defaultCat()) target = { cat: defaultCat(), series: null, y: 0 };
    }
    if (target) { navRestore(target); return; }
    // Already at the root view — use the browser's history if there is any,
    // otherwise just return to the top of the page.
    if (window.history.length > 1) {
      try { window.history.back(); return; } catch (e) {}
    }
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
  }

  // ---------- force update catalog (clear SW cache + reload) ----------
  function forceUpdate() {
    var btn = $("#updateBtn");
    if (btn) btn.classList.add("is-busy");
    toast(t("update_checking"));
    var reload = function () {
      setTimeout(function () { window.location.reload(true); }, 700);
    };
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then(function (reg) {
        var upd = reg ? reg.update() : Promise.resolve();
        Promise.resolve(upd).then(function () {
          if ("caches" in window) {
            caches.keys().then(function (ks) {
              return Promise.all(ks.map(function (k) { return caches.delete(k); }));
            }).then(reload).catch(reload);
          } else { reload(); }
        }).catch(reload);
      }).catch(reload);
    } else { reload(); }
  }

  // ---------- init ----------
  function init() {
    // Deep link: #accessories opens the platform wall, #accessories/ar15 one
    // series, #custom the contact window. Sales shares these URLs directly.
    var hs = parseHash();
    if (CATS.filter(function (c) { return c.id === hs.cat; }).length) {
      activeCat = hs.cat;
      if (normSeries(hs.series)) activeSeries = normSeries(hs.series);
    }
    applyI18n();
    renderTabs();
    renderGrid();
    injectProductSchema();
    renderCart();
    renderTrade();
    buildInquiryList();

    bindLangPicker();
    $("#search").oninput = function (e) { searchTerm = e.target.value; renderGrid(); };

    $("#cartToggle").onclick = openDrawer;
    $("#drawerClose").onclick = closeDrawer;
    $("#drawerMask").onclick = closeDrawer;
    $("#cartClear").onclick = clearCart;
    $("#cartCheckout").onclick = function () { closeDrawer(); document.getElementById("inquiry").scrollIntoView({ behavior: "smooth" }); onInquiryListShow(); };

    $("#inquiryForm").addEventListener("submit", handleSubmit);
    $("#modalClose").onclick = closeModal;
    $("#modal").addEventListener("click", function (e) { if (e.target === $("#modal")) closeModal(); });
    $("#detailClose").onclick = closeDetail;
    $("#detailModal").addEventListener("click", function (e) { if (e.target === $("#detailModal")) closeDetail(); });
    $("#sendEmail").onclick = openEmail;
    $("#printPdf").onclick = printPdf;

    // Contact section
    renderContact();
    $("#copyEmailBtn").onclick = copyEmail;
    var sendWa = $("#sendWa");
    if (CFG.whatsapp && sendWa) {
      sendWa.style.display = "";
      sendWa.onclick = openWhatsApp;
    }

    $("#installBtn").onclick = function () {
      if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt.userChoice.then(function () { deferredPrompt = null; }); }
      $("#installBar").classList.remove("show");
    };
    $("#installClose").onclick = function () { $("#installBar").classList.remove("show"); window.GUNBASE_STORE.setItem("gunbase_installed", "1"); };

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault(); deferredPrompt = e; showInstall();
    });
    window.addEventListener("appinstalled", function () { window.GUNBASE_STORE.setItem("gunbase_installed", "1"); $("#installBar").classList.remove("show"); });

    // Floating controls: Home & Update
    $("#homeBtn").onclick = function () {
      try { window.scrollTo({ top: 0, behavior: "smooth" }); }
      catch (e) { window.scrollTo(0, 0); }
    };
    $("#updateBtn").onclick = forceUpdate;
    var bb = $("#backBtn");
    if (bb) {
      bb.title = t("btn_back");
      bb.setAttribute("aria-label", t("btn_back"));
      bb.onclick = goBack;
    }

    if ("serviceWorker" in navigator) {
      // A new sw.js installs and claims the page immediately (skipWaiting +
      // clients.claim). Without this listener the visitor keeps reading the
      // document that the previous worker already handed over, so a fresh
      // deploy looks invisible until the tab is closed or manually cleared.
      // Reload exactly once, only when a worker was already in charge — a
      // first-time visitor has no controller and must not see a reload.
      var hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (!hadController) return;
        if (sessionStorage.getItem("gb_sw_reloaded") === "1") return;
        sessionStorage.setItem("gb_sw_reloaded", "1");
        window.location.reload();
      });
      setTimeout(function () { sessionStorage.removeItem("gb_sw_reloaded"); }, 4000);
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(function (reg) {
        // Ask for an update on every load, and hourly for long-lived tabs.
        if (reg && reg.update) {
          try { reg.update(); } catch (e) {}
          setInterval(function () { try { reg.update(); } catch (e) {} }, 3600000);
        }
      }).catch(function () {});
    }

    // Deep links (#thermal, #lighting, #gear …) must also work when the visitor
    // is already on the page — e.g. when the shared link is clicked in a chat
    // or the address bar changes only the fragment, which does not reload.
    window.addEventListener("hashchange", function () {
      var h = parseHash();
      if (!h.cat) return;
      if (!CATS.filter(function (c) { return c.id === h.cat; }).length) return;
      var sid = normSeries(h.series);
      if (h.cat === activeCat && sid === activeSeries) return;
      navPush();
      activeCat = h.cat;
      activeSeries = sid;
      renderTabs();
      renderGrid();
      var bar = $(".toolbar");
      if (bar && bar.scrollIntoView) {
        try { bar.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
      }
    });

    showInstall();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
