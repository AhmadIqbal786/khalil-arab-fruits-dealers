/* ==========================================================
   Bajaur Fresh Fruits — script.js
   ----------------------------------------------------------
   ★ BUSINESS DETAILS — SIRF YAHAN BADLEIN ★
   Owner ke asal number / tafseel milte hi neeche wali
   values change kar dein, poori website khud update ho
   jayegi (har WhatsApp button, call button aur pata).
   ========================================================== */
const CONFIG = {
  businessName: "Bajaur Fresh Fruits",
  tagline: "Bajaur Mandi se seedha taza phal",

  // ⚠ PLACEHOLDER NUMBER — owner ka asal WhatsApp number yahan dalein
  // Format: country code ke sath, bina "+" aur spaces ke (e.g. 923001234567)
  whatsappNumber: "923000000000",
  phoneDisplay: "+92 300 0000000", // ← PLACEHOLDER, asal number se badlein

  location: "Bajaur Mandi, Khar, Bajaur, Khyber Pakhtunkhwa",
  timing: "Rozana: Subah 6 bajay — Raat 9 bajay",
};
/* ================= CONFIG KHATAM ========================= */

(function () {
  "use strict";

  /* --- WhatsApp links: har [data-wa] button ko config se link banao --- */
  function waLink(text) {
    var base = "https://wa.me/" + CONFIG.whatsappNumber;
    return text ? base + "?text=" + encodeURIComponent(text) : base;
  }

  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.setAttribute("href", waLink(el.getAttribute("data-wa-text") || ""));
  });

  /* --- Call buttons --- */
  document.querySelectorAll("[data-tel]").forEach(function (el) {
    el.setAttribute("href", "tel:+" + CONFIG.whatsappNumber);
  });

  /* --- Phone number / location / timing text bhar dein --- */
  document.querySelectorAll("[data-phone-display]").forEach(function (el) {
    el.textContent = CONFIG.phoneDisplay;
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
