/* =========================================================
   ΣΑΡΑΝΤΗΣ — on computers (which can't place phone calls),
   every "call" button scrolls to the contact form instead.
   On phones and tablets the buttons still call directly.
   ========================================================= */
(() => {
  "use strict";
  // Phones and tablets can call; everything else (desktops and laptops, even with a touch screen) is a computer.
  const isComputer = () => {
    const ua = navigator.userAgent || "";
    const iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    return !(/Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|Kindle|Opera Mini|IEMobile/i.test(ua) || iPadOS);
  };
  const en = () => document.documentElement.lang === "en";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const form = document.getElementById("contactForm");

  function goToForm(product) {
    if (!form) return;
    const open = document.querySelector(".pmodal.is-open .pmodal__close");
    if (open) open.click();
    const msg = form.querySelector("#f-msg");
    if (product && msg && !msg.value.trim()) {
      msg.value = en() ? `I would like a price for: ${product}` : `Θα ήθελα τιμή για: ${product}`;
    }
    const note = document.getElementById("formNote");
    if (note) note.textContent = en()
      ? "Calling isn't possible from a computer: fill in the form and we'll get back to you, or call 22410 92790."
      : "Από υπολογιστή δεν γίνεται κλήση: συμπληρώστε τη φόρμα και θα επικοινωνήσουμε μαζί σας, ή καλέστε στο 22410 92790.";
    form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    form.classList.remove("is-flash"); void form.offsetWidth; form.classList.add("is-flash");
    setTimeout(() => { const f = form.querySelector("#f-name"); if (f) f.focus({ preventScroll: true }); }, reduce ? 0 : 700);
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (!a || !isComputer()) return;
    e.preventDefault();
    const title = a.closest(".pmodal") && document.getElementById("pmTitle");
    const product = title ? title.textContent.trim() : "";
    if (form) { goToForm(product); return; }
    // products page: go to the homepage form (skip the intro), carrying the product name
    try { sessionStorage.setItem("sar-back", "1"); sessionStorage.setItem("sar-y", "0"); } catch (err) {}
    location.href = "index.html?contact=1" + (product ? "&product=" + encodeURIComponent(product) : "");
  }, true);

  // arriving on the homepage from a products page
  if (form) {
    const q = new URLSearchParams(location.search);
    if (q.get("contact")) {
      const product = q.get("product") || "";
      history.replaceState(null, "", location.pathname);
      window.addEventListener("load", () => setTimeout(() => goToForm(product), 150));
    }
  }
})();
