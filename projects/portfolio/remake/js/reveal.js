/**
 * reveal.js — FE-C · section reveal for [data-reveal] (MC 10286.32.2).
 * Removes the html.no-js class at load (the inversion pattern documented in
 * css/50-motion.css: while .no-js is on, nothing is hidden, so JS-off users
 * and reduced-motion users always see the final state). Then ONE
 * IntersectionObserver adds .is-revealed; elements already in view are
 * revealed synchronously so there is no flash of hidden content above the
 * fold. Items revealed in the same callback batch stagger 80 ms apart via
 * transition-delay — set only under the no-preference guard.
 *
 * Cycle-1 fix (FIX-cycle1-reveal.md): the observer is threshold 0 with a
 * GENEROUS positive rootMargin, so a section reveals as soon as it comes
 * near the viewport — an old threshold 0.15 + clipped bottom margin never
 * fired for tall/below-fold sections during fast programmatic scrolling
 * (IO delivery is async; a section could enter and leave the root between
 * deliveries, netting an isIntersecting:false entry). A passive scroll
 * safety net additionally reveals any still-hidden section whose top edge
 * has reached the viewport top, so a missed delivery can never strand a
 * section at opacity 0.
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
  /* threshold 0 + expanded root: reveal starts before the section touches
     the viewport edge, so even a coarse scroll step cannot jump past it. */
  var IO_OPTIONS = { threshold: 0, rootMargin: '20% 0px 20% 0px' };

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

    var pending = list.slice();
    var io = null;

    /* Reveal one batch; stagger indexes within the batch only when the
       caller asks (items revealed synchronously at init must not delay). */
    function revealBatch(batch, stagger) {
      if (!batch.length) {
        return;
      }
      batch.forEach(function (el, batchIndex) {
        if (stagger) {
          el.style.transitionDelay =
            Math.min(batchIndex, STAGGER_MAX - 1) * STAGGER_MS + 'ms';
        }
        el.classList.add(REVEALED);
        var i = pending.indexOf(el);
        if (i !== -1) {
          pending.splice(i, 1);
        }
        if (io) {
          io.unobserve(el);
        }
      });
      if (!pending.length) {
        window.removeEventListener('scroll', onScroll);
        if (io) {
          io.disconnect();
        }
      }
    }

    io = new IntersectionObserver(function (entries) {
      var visible = entries.filter(function (entry) {
        return entry.isIntersecting;
      }).map(function (entry) {
        return entry.target;
      });
      revealBatch(visible, true);
    }, IO_OPTIONS);

    /* Belt-and-braces (cycle-1): IO delivery is async, so during fast
       scrolling an entry can be missed. Any pending section whose top edge
       has reached the viewport top is revealed here, unconditionally. */
    function onScroll() {
      var reached = [];
      for (var i = 0; i < pending.length; i++) {
        if (pending[i].getBoundingClientRect().top < window.innerHeight) {
          reached.push(pending[i]);
        }
      }
      revealBatch(reached, true);
    }

    /* Already in view at load: reveal now, un-staggered (no FOUC above
       the fold). Everything else enters the observer + scroll safety net. */
    var firstView = list.filter(function (el) {
      var box = el.getBoundingClientRect();
      return box.top < window.innerHeight && box.bottom > 0;
    });
    revealBatch(firstView, false);
    pending.forEach(function (el) {
      io.observe(el);
    });
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
