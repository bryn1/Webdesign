/* Scroll-spy for the fixed nav (ARCHITECT-PLAN §2 nav contract, §6: js/nav.js).
   State only: it sets aria-current="true" on the nav link of the section occupying
   the reading zone just below the fixed bar. No styles, no animation — nothing to
   reduce-guard (prefers-reduced-motion is irrelevant here); css/20-nav-hero.css
   renders the state. Links work without this file (JS-off safe).

   Cycle-3 (P3 fix): an IntersectionObserver only fires on newly-crossed
   thresholds, so a scroll resting with a short section (e.g. #presentation) in
   the zone kept showing the previous link — stale at rest. Deterministic
   replacement: on every scroll/resize (and at load) recompute the current pair
   from geometry — the LAST section whose top has passed the zone bottom is
   current — so the spy is always correct wherever the page rests. */
(function () {
  'use strict';

  var nav = document.querySelector('nav');
  if (!nav) {
    return;
  }

  var links = Array.prototype.slice.call(
    nav.querySelectorAll('a[href^="#"]')
  );

  /* Pair each in-page link with its section; unmatched links stay inert. */
  var pairs = [];
  links.forEach(function (link) {
    var id = (link.getAttribute('href') || '').slice(1);
    var section = id ? document.getElementById(id) : null;
    if (section) {
      pairs.push({ link: link, section: section });
    }
  });
  if (!pairs.length) {
    return;
  }

  function activate(pair) {
    for (var i = 0; i < pairs.length; i += 1) {
      if (pairs[i] === pair) {
        pairs[i].link.setAttribute('aria-current', 'true');
      } else {
        pairs[i].link.removeAttribute('aria-current');
      }
    }
  }

  /* The reading zone starts at 20% and ends at 35% of the viewport height
     (below the fixed bar, at the reading line — same zone the old observer
     rootMargin '-20% 0px -65% 0px' expressed). The current section is the
     last one whose top edge has reached (passed upward through) the zone
     bottom; a section fully above the zone stays current until the next one
     arrives, so gaps and short sections never leave a stale or empty state. */
  var ZONE_BOTTOM = 0.35;

  function sync() {
    /* Nav condense state (css/20-nav-hero.css paints it; under
       prefers-reduced-motion the CSS ignores the class entirely): toggle
       from the SAME scroll handler the spy already runs — no new listener. */
    document.documentElement.classList.toggle(
      'nav-condensed',
      window.scrollY > 16
    );
    /* Bottom-of-page guard: a short final section (#kontakt) can stop with
       its top still below the zone while the document bottom is in view;
       then the last link is current. */
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2
    ) {
      activate(pairs[pairs.length - 1]);
      return;
    }
    var zoneBottom = window.innerHeight * ZONE_BOTTOM;
    var current = pairs[0];
    for (var i = 0; i < pairs.length; i += 1) {
      if (pairs[i].section.getBoundingClientRect().top <= zoneBottom) {
        current = pairs[i];
      }
    }
    activate(current);
  }

  sync();
  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync, { passive: true });

  /* Anchor guard: after an in-page jump, keyboard focus follows to the target
     section so Tab continues from there instead of re-entering the bar. The
     browser still performs the hash navigation itself (preventDefault not
     used); the rAF sync runs after the jump scroll has settled so the clicked
     link reads current even without a further scroll event. */
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      var id = (link.getAttribute('href') || '').slice(1);
      var section = id ? document.getElementById(id) : null;
      if (!section) {
        return;
      }
      if (!section.hasAttribute('tabindex')) {
        section.setAttribute('tabindex', '-1');
      }
      section.focus({ preventScroll: true });
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(sync);
      }
    });
  });
})();
