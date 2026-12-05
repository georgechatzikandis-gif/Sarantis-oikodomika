/* =========================================================
   ΣΑΡΑΝΤΗΣ — floating call button (landline)
   ========================================================= */
(() => {
  "use strict";
  const PHONE = "+302241092790", PHONE_TXT = "22410 92790";
  const T = {
    el: { hint: "Καλέστε μας · " + PHONE_TXT, label: "Κλήση στο " + PHONE_TXT },
    en: { hint: "Call us · " + PHONE_TXT, label: "Call " + PHONE_TXT },
  };
  const lg = () => (document.documentElement.lang === "en" ? "en" : "el");
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';

  const wrap = document.createElement("div");
  wrap.className = "fab fab--call";
  document.body.appendChild(wrap);

  function render() {
    const t = T[lg()];
    wrap.innerHTML = `
      <span class="fab__hint" aria-hidden="true">${t.hint}</span>
      <a class="fab__btn" href="tel:${PHONE}" aria-label="${t.label}"><span class="fab__phone">${ICON}</span></a>`;
    wrap.querySelector(".fab__btn").addEventListener("click", () => wrap.classList.add("was-used"));
  }
  document.addEventListener("langchange", render);
  render();
  // show the hint bubble briefly once the visitor starts scrolling
  let hinted = false;
  window.addEventListener("scroll", () => {
    if (hinted || window.scrollY < 300) return;
    hinted = true;
    wrap.classList.add("show-hint");
    setTimeout(() => wrap.classList.remove("show-hint"), 4000);
  }, { passive: true });
})();
