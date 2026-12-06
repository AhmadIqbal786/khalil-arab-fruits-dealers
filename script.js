/* ==========================================================
   Khalil & Arab Fruits Dealers — script.js
   ----------------------------------------------------------
   ★ BUSINESS DETAILS — SIRF YAHAN BADLEIN ★
   Neeche wali values change kar dein, poori website khud
   update ho jayegi (har WhatsApp button, call button, pata).
   ========================================================== */
const CONFIG = {
  businessName: "Khalil & Arab Fruits Dealers",
  tagline: "Merwas Mandi, Mardan se seedha taza phal",

  // Khalil Ahmad (Owner) — primary WhatsApp / call
  // Format: country code ke sath, bina "+" aur spaces ke
  whatsappNumber: "923275654925",
  phoneDisplay: "+92 327 5654925",

  // Arab Khan (Owner) — doosra number
  whatsappNumber2: "923038263129",
  phoneDisplay2: "+92 303 8263129",

  location: "Merwas Mandi, Charsadda Road, Mardan, Khyber Pakhtunkhwa",
  timing: "Rozana: Subah 6 bajay — Raat 9 bajay",
};
/* ================= CONFIG KHATAM ========================= */

(function () {
  "use strict";

  /* --- WhatsApp links: [data-wa] = Khalil, [data-wa2] = Arab Khan --- */
  function waLink(number, text) {
    var base = "https://wa.me/" + number;
    return text ? base + "?text=" + encodeURIComponent(text) : base;
  }

  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.setAttribute("href", waLink(CONFIG.whatsappNumber, el.getAttribute("data-wa-text") || ""));
  });
  document.querySelectorAll("[data-wa2]").forEach(function (el) {
    el.setAttribute("href", waLink(CONFIG.whatsappNumber2, el.getAttribute("data-wa-text") || ""));
  });

  /* --- Call buttons --- */
  document.querySelectorAll("[data-tel]").forEach(function (el) {
    el.setAttribute("href", "tel:+" + CONFIG.whatsappNumber);
  });
  document.querySelectorAll("[data-tel2]").forEach(function (el) {
    el.setAttribute("href", "tel:+" + CONFIG.whatsappNumber2);
  });

  /* --- Phone / location / timing text bhar dein --- */
  document.querySelectorAll("[data-phone-display]").forEach(function (el) {
    el.textContent = CONFIG.phoneDisplay;
  });
  document.querySelectorAll("[data-phone-display-2]").forEach(function (el) {
    el.textContent = CONFIG.phoneDisplay2;
  });
  document.querySelectorAll("[data-location]").forEach(function (el) {
    el.textContent = CONFIG.location;
  });
  document.querySelectorAll("[data-timing]").forEach(function (el) {
    el.textContent = CONFIG.timing;
  });

  /* --- Mobile menu --- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* --- Header par halki si shadow scroll par --- */
  var header = document.getElementById("siteHeader");
  if (header) {
    window.addEventListener("scroll", function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    }, { passive: true });
  }

  /* --- Footer year --- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
