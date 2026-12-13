/* album.js — the whole script: motion family 1 (reveal) only.
   Runs after parse; adds the js-motion class so from-states exist
   ONLY with JS. Reduced motion: observer never attaches, the reduce
   block pins the end state. 0 external requests, 0 timers. */
(function () {
  "use strict";

  var doc = document.documentElement;

  function visaAlla() {
    var alla = document.querySelectorAll(".ro");
    for (var i = 0; i < alla.length; i++) alla[i].classList.add("sed");
  }

  doc.classList.add("js-motion");

  /* amendment 2 — pointer-follow tilt on the hero plate (CSS-3D, ±2.5deg).
     One passive listener on the figure, one rAF flag (no timer loops).
     Guards: fine pointer + hover + no-preference. Phones and reduced
     motion never attach it; the plate then sits flat, identical to v1. */
  var hyll = document.querySelector(".hero-art");
  var plate = document.querySelector(".hero-art .plate");
  var mm = window.matchMedia;
  if (hyll && plate && mm &&
      mm("(hover: hover) and (pointer: fine)").matches &&
      mm("(prefers-reduced-motion: no-preference)").matches) {
    var pend = false, lx = 0, ly = 0;
    hyll.addEventListener("pointermove", function (e) {
      var r = hyll.getBoundingClientRect();
      lx = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1));
      ly = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1));
      if (!pend) {
        pend = true;
        requestAnimationFrame(function () {
          pend = false;
          plate.style.setProperty("--lid", (lx * 2.5).toFixed(2) + "deg");
          plate.style.setProperty("--lut", (-ly * 2.5).toFixed(2) + "deg");
        });
      }
    }, { passive: true });
    hyll.addEventListener("pointerleave", function () {
      plate.style.setProperty("--lid", "0deg");
      plate.style.setProperty("--lut", "0deg");
    }, { passive: true });
  }

  var reducer = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!("IntersectionObserver" in window) || (reducer && reducer.matches)) {
    visaAlla();
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add("sed");
        io.unobserve(entries[i].target);
      }
    }
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });

  var alla = document.querySelectorAll(".ro");
  for (var i = 0; i < alla.length; i++) io.observe(alla[i]);
})();
