/**
 * reveal.js — FE-C · section reveal for [data-reveal] (MC 10286.32.2).
 * Removes the html.no-js class at load (the inversion pattern documented in
 * css/50-motion.css: while .no-js is on, nothing is hidden, so JS-off users
 * and reduced-motion users always see the final state). Then ONE
 * IntersectionObserver adds .is-revealed; elements already in view are
 * revealed synchronously so there is no flash of hidden content above the
 * fold. Items revealed in the same callback batch stagger 80 ms apart via
 * transition-delay — set only under the no-preference guard.
 * Guard: prefers-reduced-motion ⇒ reveal everything immediately.
 * No IntersectionObserver ⇒ same. Pure DOM, IIFE, never throws by design
 * (an early death keeps .no-js on, which keeps all content visible).
 */
(function () {
  'use strict';

  var REVEALED = 'is-revealed';
  var STAGGER_MS = 80;   /* plan §3: 80 ms stagger                 */
  var STAGGER_MAX = 4;   /* cap per batch: ≤ 240 ms extra latency  */
  var REDUCE_QUERY = '(prefers-reduced-motion: no-preference)';

  function items() {
    return Array.prototype.slice.call(
      document.querySelectorAll('[data-reveal]')
    );
  }

  function showAll(list) {
    list.forEach(function (el) {
      el.classList.add(REVEALED);
    });
  }

  function init() {
    document.documentElement.classList.remove('no-js');

    var list = items();
    if (!list.length) {
      return;
    }

    var animate = typeof window.matchMedia === 'function' &&
      window.matchMedia(REDUCE_QUERY).matches;
    if (!animate || typeof window.IntersectionObserver !== 'function') {
      showAll(list);
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      var visible = entries.filter(function (entry) {
        return entry.isIntersecting;
      });
      visible.forEach(function (entry, batchIndex) {
        var el = entry.target;
        el.style.transitionDelay =
          Math.min(batchIndex, STAGGER_MAX - 1) * STAGGER_MS + 'ms';
        el.classList.add(REVEALED);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    list.forEach(function (el) {
      var box = el.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) {
        el.classList.add(REVEALED);
      } else {
        io.observe(el);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
