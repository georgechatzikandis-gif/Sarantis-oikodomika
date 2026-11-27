/* =========================================================
   ΣΑΡΑΝΤΗΣ — products.html (one page per brand: ?brand=isomat)
   ========================================================= */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = window.SarCatalog;
  const D = window.SAR_DATA;

  const T = {
    el: { all: "ΠΡΟΪΟΝΤΑ", allTag: "Επιλεγμένα προϊόντα από τις εταιρείες που εμπιστευόμαστε. Πατήστε σε ένα προϊόν για λεπτομέρειες.",
          site: "Επίσημο site", inStore: "Διαθέσιμα στο κατάστημα", title: (b) => `${b} | Σαράντης Οικοδομικά Υλικά`, titleAll: "Προϊόντα | Σαράντης Οικοδομικά Υλικά" },
    en: { all: "PRODUCTS", allTag: "Selected products from the brands we trust. Tap a product for details.",
          site: "Official site", inStore: "Available in store", title: (b) => `${b} | Sarantis Building Materials`, titleAll: "Products | Sarantis Building Materials" },
  };
  const lg = () => (root.lang === "en" ? "en" : "el");
  const params = new URLSearchParams(location.search);
  let brand = params.get("brand");
  if (!brand || !(brand in D.brands)) brand = "all";

  /* ---------- hero ---------- */
  const hero = $("#bhero");
  function letters(txt) { return [...txt].map((c, i) => `<span style="--i:${i}">${c === " " ? "&nbsp;" : c}</span>`).join(""); }
  function paintHero(key, count, animate) {
    const t = T[lg()];
    const b = key === "all" ? null : D.brands[key];
    $("#bheroName").innerHTML = letters(b ? b.name : t.all);
    $("#bheroTag").textContent = b ? b.tag[lg()] : t.allTag;
    hero.style.setProperty("--bc", b ? b.color : "var(--yellow)");
    const img = $("#bheroImg");
    const src = b ? b.img : "assets/bg/screwdrivers.jpg";
    if (img.getAttribute("src") !== src) img.setAttribute("src", src);
    const ext = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
    $("#bheroMeta").innerHTML = (count ? `<span><b>${C.L[lg()].count(count)}</b></span>` : `<span><b>${t.inStore}</b></span>`) +
      (b ? `<a href="${b.site}" target="_blank" rel="noopener">${t.site} ${b.name}${ext}</a>` : "");
    document.title = b ? t.title(b.name) : t.titleAll;
    if (animate && !reduce) { hero.classList.remove("is-switch"); void hero.offsetWidth; hero.classList.add("is-switch"); }
  }

  let lastCount = 0;
  const cat = C.mount({
    grid: $("#catalogGrid"), tabs: $("#brandTabs"), filter: brand,
    onFilter: (key, count) => {
      const changed = key !== brand;
      brand = key; lastCount = count;
      paintHero(key, count, changed);
      const url = key === "all" ? location.pathname : `${location.pathname}?brand=${key}`;
      history.replaceState(null, "", url + (params.get("lang") ? (key === "all" ? "?" : "&") + "lang=" + params.get("lang") : ""));
      if (changed) window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    },
  });
  document.addEventListener("langchange", () => paintHero(brand, lastCount, false));

  /* ---------- theme toggle ---------- */
  const tBtn = $("#themeToggle");
  const syncTheme = () => {
    const light = root.dataset.theme === "light";
    tBtn.setAttribute("aria-label", window.I18N ? window.I18N.t(light ? "Εναλλαγή σε σκούρο θέμα" : "Εναλλαγή σε φωτεινό θέμα") : "");
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", light ? "#f3f2ee" : "#0a0a0a");
  };
  tBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    const apply = () => { root.dataset.theme = next; try { localStorage.setItem("theme", next); } catch (e) {} syncTheme(); };
    tBtn.classList.remove("is-spin"); void tBtn.offsetWidth; tBtn.classList.add("is-spin");
    if (document.startViewTransition && !reduce) {
      const r = tBtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      root.style.setProperty("--tx", x + "px"); root.style.setProperty("--ty", y + "px");
      root.style.setProperty("--tr", Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + "px");
      document.startViewTransition(apply);
    } else apply();
  });
  document.addEventListener("langchange", syncTheme);

  /* ---------- back to the homepage without restarting it ---------- */
  document.querySelectorAll('a[href="index.html"]').forEach((link) => link.addEventListener("click", (e) => {
    try { sessionStorage.setItem("sar-back", "1"); } catch (err) {}
    let fromHome = false;
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      fromHome = !!r && r.origin === location.origin && !/products\.html$/.test(r.pathname);
    } catch (err) {}
    if (fromHome && history.length > 1) { e.preventDefault(); history.back(); }
  }));

  $("#year").textContent = new Date().getFullYear();
  if (window.I18N) window.I18N.init();
  syncTheme();
})();
