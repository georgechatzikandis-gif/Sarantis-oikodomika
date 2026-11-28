/* =========================================================
   ΣΑΡΑΝΤΗΣ — floating contact button (WhatsApp + call)
   Change the numbers here if needed.
   ========================================================= */
(() => {
  "use strict";
  // WhatsApp number in international format, digits only (30 = Greece).
  // If WhatsApp is on a mobile phone, put that number here, e.g. "3069XXXXXXXX".
  const WHATSAPP = "306943421749";
  const PHONE = "+302241092790", PHONE_TXT = "22410 92790";

  const T = {
    el: { label: "Επικοινωνία", open: "Επικοινωνήστε μαζί μας", close: "Κλείσιμο", wa: "WhatsApp", waSub: "Στείλτε μήνυμα",
          call: "Κλήση", msg: "Γεια σας! Θα ήθελα πληροφορίες για οικοδομικά υλικά." },
    en: { label: "Contact", open: "Contact us", close: "Close", wa: "WhatsApp", waSub: "Send a message",
          call: "Call", msg: "Hello! I would like some information about building materials." },
  };
  const lg = () => (document.documentElement.lang === "en" ? "en" : "el");

  const WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.6L3 29l7-2.2c1.8 1 3.9 1.5 6 1.5 7 0 12.7-5.6 12.7-12.6C28.7 8.6 23 3 16 3zm0 23.1c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.2 5 16 5s10.6 4.8 10.6 10.6S21.8 26.1 16 26.1zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.4z"/></svg>';
  const PHONE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';
  const CHAT_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>';
  const X_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  const wrap = document.createElement("div");
  wrap.className = "fab";
  document.body.appendChild(wrap);

  function render() {
    const t = T[lg()];
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t.msg)}`;
    const open = wrap.classList.contains("is-open");
    wrap.innerHTML = `
      <div class="fab__menu" id="fabMenu" ${open ? "" : "inert"}>
        <a class="fab__item fab__item--wa" href="${waHref}" target="_blank" rel="noopener" style="--i:1">
          <span class="fab__ic">${WA_ICON}</span><span><b>${t.wa}</b><small>694 342 1749</small></span></a>
        <a class="fab__item fab__item--call" href="tel:${PHONE}" style="--i:0">
          <span class="fab__ic">${PHONE_ICON}</span><span><b>${t.call}</b><small>${PHONE_TXT}</small></span></a>
      </div>
      <span class="fab__hint" aria-hidden="true">${t.open}</span>
      <button class="fab__btn" type="button" aria-expanded="${open}" aria-controls="fabMenu" aria-label="${open ? t.close : t.open}">
        <span class="fab__wa">${WA_ICON}</span><span class="fab__x">${X_ICON}</span>
      </button>`;
    wrap.querySelector(".fab__btn").addEventListener("click", toggle);
  }
  function toggle(force) {
    const open = typeof force === "boolean" ? force : !wrap.classList.contains("is-open");
    wrap.classList.toggle("is-open", open);
    wrap.classList.add("was-used");
    const btn = wrap.querySelector(".fab__btn");
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? T[lg()].close : T[lg()].open);
    const menu = wrap.querySelector(".fab__menu");
    if (open) menu.removeAttribute("inert"); else menu.setAttribute("inert", "");
  }
  document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) toggle(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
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
