/* =========================================================
   ΣΑΡΑΝΤΗΣ — product cards, filters & product details window
   Used on the homepage (featured products) and on products.html
   ========================================================= */
(() => {
  "use strict";
  const DATA = window.SAR_DATA;
  if (!DATA) return;

  const L = {
    el: {
      all: "Όλα", details: "Λεπτομέρειες", features: "Χαρακτηριστικά", specs: "Τεχνικά στοιχεία",
      askPrice: "Ρωτήστε τιμή", email: "Στείλτε email", site: "Περισσότερα στο site του κατασκευαστή",
      close: "Κλείσιμο", prev: "Προηγούμενο προϊόν", next: "Επόμενο προϊόν", isNew: "ΝΕΟ",
      count: (n) => `${n} ${n === 1 ? "προϊόν" : "προϊόντα"}`,
      emptyTitle: (b) => `Η γκάμα της ${b} είναι διαθέσιμη στο κατάστημα`,
      emptyText: "Ετοιμάζουμε τον κατάλογο. Μέχρι τότε, καλέστε μας ή περάστε από το κατάστημα για διαθεσιμότητα και τιμές.",
      call: "Καλέστε μας", subject: (n) => `Ερώτηση για ${n}`,
      body: (n) => `Γεια σας,\n\nθα ήθελα πληροφορίες και τιμή για το προϊόν ${n}.\n\nΕυχαριστώ!`,
    },
    en: {
      all: "All", details: "Details", features: "Key features", specs: "Technical data",
      askPrice: "Ask for a price", email: "Send an email", site: "More on the manufacturer's site",
      close: "Close", prev: "Previous product", next: "Next product", isNew: "NEW",
      count: (n) => `${n} ${n === 1 ? "product" : "products"}`,
      emptyTitle: (b) => `The ${b} range is available in store`,
      emptyText: "Our online catalogue is on its way. Until then, call us or visit the store for availability and prices.",
      call: "Call us", subject: (n) => `Inquiry about ${n}`,
      body: (n) => `Hello,\n\nI would like information and a price for ${n}.\n\nThank you!`,
    },
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "el");
  const tr = () => L[lang()];
  const pname = (p) => (lang() === "en" && p.nameEn ? p.nameEn : p.name);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PHONE = "+302241092790", PHONE_TXT = "22410 92790", MAIL = "sarantis1985@hotmail.com";

  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  };

  /* ---------- cards ---------- */
  function cardHTML(p, i) {
    const b = DATA.brands[p.brand], t = tr(), lg = lang();
    return `<article class="pcard${p.photo ? " pcard--photo" : ""}" style="--bc:${b.color};--i:${i}" data-id="${p.id}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="${esc(pname(p))} – ${esc(t.details)}">
      <div class="pcard__media">
        <span class="pcard__brand">${b.name}</span>
        ${p.badge === "new" ? `<span class="pcard__badge">${t.isNew}</span>` : ""}
        <img src="${p.img}" alt="${esc(pname(p))}" width="640" height="640" loading="lazy" decoding="async" draggable="false">
        <span class="pcard__shine" aria-hidden="true"></span>
      </div>
      <div class="pcard__body">
        <span class="pcard__cat">${esc(p.cat[lg])}</span>
        <h3 class="pcard__name">${esc(pname(p))}</h3>
        <p class="pcard__desc">${esc(p.desc[lg])}</p>
        ${p.price ? `<span class="pcard__price">${p.price}</span>` : ""}
        <span class="pcard__more">${t.details}${ICON.arrow}</span>
      </div>
    </article>`;
  }

  function emptyHTML(brandKey, groupKey) {
    const g = groupKey && DATA.groups && DATA.groups[groupKey];
    if (g || !DATA.brands[brandKey]) {
      const t = tr(), name = g ? g[lang()] : "";
      return `<div class="pempty" style="--bc:var(--yellow)">
      <img src="${g ? g.img : "assets/bg/storefront.jpg"}" alt="" loading="lazy">
      <div>
        <h3>${esc(lang() === "en" ? `${name}: available in store` : `${name}: διαθέσιμα στο κατάστημα`)}</h3>
        <p>${esc(lang() === "en" ? "We stock a wide range in this category. Call us or visit the store for availability and prices." : "Έχουμε μεγάλη γκάμα σε αυτή την κατηγορία. Καλέστε μας ή περάστε από το κατάστημα για διαθεσιμότητα και τιμές.")}</p>
        <div class="pempty__actions">
          <a class="btn btn--yellow" href="tel:${PHONE}"><span>${t.call} · ${PHONE_TXT}</span>${ICON.phone}</a>
        </div>
      </div>
    </div>`;
    }
    const b = DATA.brands[brandKey], t = tr();
    return `<div class="pempty" style="--bc:${b.color}">
      <img src="${b.img}" alt="${b.name}" loading="lazy">
      <div>
        <h3>${esc(t.emptyTitle(b.name))}</h3>
        <p>${esc(t.emptyText)}</p>
        <div class="pempty__actions">
          <a class="btn btn--yellow" href="tel:${PHONE}"><span>${t.call} · ${PHONE_TXT}</span>${ICON.phone}</a>
          ${/^https?:/.test(b.site) ? `<a class="btn btn--ghost" href="${b.site}" target="_blank" rel="noopener"><span>${b.name}</span>${ICON.ext}</a>` : ""}
        </div>
      </div>
    </div>`;
  }

  /* A grid that can be filtered by brand */
  function mount({ grid, tabs, filter = "all", limit = 0, onFilter, brands = null, exclude = null, group = null, apparel = null }) {
    let current = filter, list = [], curGroup = group;
    const inGroup = (p) => {
      const g = curGroup && DATA.groups && DATA.groups[curGroup];
      if (!g) return true;
      if (p.apparel && !g.apparel) return false;
      if (g.apparelOnly && !p.apparel) return false;
      return (g.ids && g.ids.includes(p.id)) || (g.brands && g.brands.includes(p.brand));
    };
    const products = () => DATA.products.filter((p) =>
      (!brands || brands.includes(p.brand)) && (!exclude || !exclude.includes(p.brand)) &&
      (apparel === null || !!p.apparel === apparel) &&
      inGroup(p) && (current === "all" || p.brand === current));

    function paint(animate) {
      list = products();
      const shown = limit ? list.slice(0, limit) : list;
      grid.innerHTML = shown.length ? shown.map(cardHTML).join("") : emptyHTML(current, curGroup);
      grid.classList.toggle("is-empty", !shown.length);
      if (animate && !reduce) {
        grid.classList.remove("is-animating"); void grid.offsetWidth; grid.classList.add("is-animating");
      } else grid.classList.add("is-shown");
      if (tabs) syncTabs();
      if (onFilter) onFilter(current, list.length);
    }
    function syncTabs() {
      const btns = tabs.querySelectorAll("[data-filter]");
      btns.forEach((b) => {
        const on = b.dataset.filter === current;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
        if (on) {
          const ind = tabs.querySelector(".ptabs__ind");
          if (ind) { ind.style.width = b.offsetWidth + "px"; ind.style.transform = `translateX(${b.offsetLeft}px)`; }
        }
      });
    }
    function setFilter(f) {
      if (f === current && grid.children.length) return;
      current = f;
      if (reduce) return paint(false);
      grid.classList.add("is-leaving");
      setTimeout(() => { grid.classList.remove("is-leaving"); paint(true); }, 220);
    }
    if (tabs) {
      tabs.addEventListener("click", (e) => {
        const b = e.target.closest("[data-filter]");
        if (b) setFilter(b.dataset.filter);
      });
      window.addEventListener("resize", syncTabs);
    }
    grid.addEventListener("click", (e) => {
      const c = e.target.closest(".pcard");
      if (c) openModal(c.dataset.id, list, c);
    });
    grid.addEventListener("keydown", (e) => {
      const c = e.target.closest(".pcard");
      if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(c.dataset.id, list, c); }
    });
    // tilt + light that follows the pointer
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) {
      grid.addEventListener("mousemove", (e) => {
        const c = e.target.closest(".pcard"); if (!c) return;
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
        c.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
        c.style.setProperty("--mx", `${x * 100}%`);
        c.style.setProperty("--my", `${y * 100}%`);
      });
      grid.addEventListener("mouseout", (e) => {
        const c = e.target.closest(".pcard");
        if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); }
      });
    }
    document.addEventListener("langchange", () => { paint(false); if (modal && !modal.hidden) renderModal(); });
    paint(false);
    return { setFilter, get filter() { return current; }, get group() { return curGroup; },
      setGroup(g) { curGroup = g; paint(true); } };
  }

  /* ---------- product details window ---------- */
  let modal, mList = [], mIdx = 0, lastFocus = null;
  function buildModal() {
    modal = document.createElement("div");
    modal.className = "pmodal";
    modal.hidden = true;
    modal.innerHTML = `<div class="pmodal__backdrop" data-close></div>
      <div class="pmodal__panel" role="dialog" aria-modal="true" aria-labelledby="pmTitle">
        <button class="pmodal__close" type="button" data-close></button>
        <button class="pmodal__nav pmodal__nav--prev" type="button" data-step="-1"></button>
        <button class="pmodal__nav pmodal__nav--next" type="button" data-step="1"></button>
        <div class="pmodal__content"></div>
      </div>`;
    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => {
      const th = e.target.closest(".pmodal__thumb");
      if (th) {
        const img = modal.querySelector(".pmodal__media > img");
        img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
        img.src = th.dataset.src;
        modal.querySelectorAll(".pmodal__thumb").forEach((b) => b.classList.toggle("is-on", b === th));
        return;
      }
      if (e.target.closest("[data-close]")) closeModal();
      const s = e.target.closest("[data-step]");
      if (s) step(+s.dataset.step);
    });
    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") { // keep focus inside the window
        const f = [...modal.querySelectorAll("button, a[href]")].filter((el) => el.offsetParent);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    // swipe between products on phones
    let sx = null;
    modal.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    modal.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 70) step(dx < 0 ? 1 : -1);
    });
  }
  function renderModal(dir) {
    const p = mList[mIdx], b = DATA.brands[p.brand], t = tr(), lg = lang();
    const panel = modal.querySelector(".pmodal__panel");
    panel.style.setProperty("--bc", b.color);
    modal.querySelector(".pmodal__close").setAttribute("aria-label", t.close);
    modal.querySelector(".pmodal__close").innerHTML = ICON.close;
    const prev = modal.querySelector(".pmodal__nav--prev"), next = modal.querySelector(".pmodal__nav--next");
    prev.innerHTML = ICON.left; next.innerHTML = ICON.right;
    prev.setAttribute("aria-label", t.prev); next.setAttribute("aria-label", t.next);
    prev.hidden = next.hidden = mList.length < 2;
    const mailHref = `mailto:${MAIL}?subject=${encodeURIComponent(t.subject(pname(p)))}&body=${encodeURIComponent(t.body(pname(p)))}`;
    const c = modal.querySelector(".pmodal__content");
    c.innerHTML = `
      <div class="pmodal__media${p.photo ? " pmodal__media--photo" : ""}">
        <span class="pcard__brand">${b.name}</span>
        ${p.badge === "new" ? `<span class="pcard__badge">${t.isNew}</span>` : ""}
        <img src="${p.full || (p.photo ? p.img.replace("assets/products/", "assets/products/full/") : p.img)}" alt="${esc(pname(p))}">
        <span class="pmodal__count">${mIdx + 1} / ${mList.length}</span>
        ${p.gallery && p.gallery.length > 1 ? `<div class="pmodal__thumbs">${p.gallery.map((g, i) => `<button type="button" class="pmodal__thumb${i ? "" : " is-on"}" data-src="${g}" aria-label="${i + 1} / ${p.gallery.length}"><img src="${g}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      </div>
      <div class="pmodal__info">
        <span class="pcard__cat">${esc(p.cat[lg])}</span>
        <h2 id="pmTitle">${esc(pname(p))}</h2>
        <p class="pmodal__desc">${esc(p.desc[lg])}</p>
        ${p.price ? `<p class="pmodal__price"><span>${lg === "en" ? "Suggested retail price" : "Προτεινόμενη τιμή λιανικής"}</span><b>${p.price}</b></p>` : ""}
        <h4>${t.features}</h4>
        <ul class="pmodal__feats">${p.feats[lg].map((f, i) => `<li style="--i:${i}">${ICON.check}<span>${esc(f)}</span></li>`).join("")}</ul>
        ${p.specs && p.specs.length ? `<h4>${t.specs}</h4><dl class="pmodal__specs">${p.specs.map((s, i) => `<div style="--i:${i}"><dt>${esc(s.k[lg])}</dt><dd>${esc(s.v[lg])}</dd></div>`).join("")}</dl>` : ""}
        <div class="pmodal__actions">
          <a class="btn btn--yellow" href="tel:${PHONE}"><span>${t.askPrice} · ${PHONE_TXT}</span>${ICON.phone}</a>
          <a class="btn btn--ghost" href="${mailHref}"><span>${t.email}</span>${ICON.mail}</a>
        </div>
        ${/^https?:/.test(p.url) ? `<a class="pmodal__ext" href="${p.url}" target="_blank" rel="noopener">${t.site} (${b.name})${ICON.ext}</a>` : ""}
      </div>`;
    c.classList.remove("is-next", "is-prev", "is-in");
    void c.offsetWidth;
    c.classList.add(dir > 0 ? "is-next" : dir < 0 ? "is-prev" : "is-in");
  }
  function openModal(id, list, fromEl) {
    if (!modal) buildModal();
    mList = list.length ? list : DATA.products;
    mIdx = Math.max(0, mList.findIndex((p) => p.id === id));
    lastFocus = fromEl || document.activeElement;
    renderModal(0);
    modal.hidden = false;
    document.documentElement.classList.add("has-modal");
    requestAnimationFrame(() => modal.classList.add("is-open"));
    setTimeout(() => modal.querySelector(".pmodal__close").focus(), 50);
  }
  function closeModal() {
    modal.classList.remove("is-open");
    document.documentElement.classList.remove("has-modal");
    setTimeout(() => { modal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }, reduce ? 0 : 320);
  }
  function step(d) {
    if (mList.length < 2) return;
    mIdx = (mIdx + d + mList.length) % mList.length;
    renderModal(d);
  }

  window.SarCatalog = { mount, openModal, data: DATA, lang, L };
})();
