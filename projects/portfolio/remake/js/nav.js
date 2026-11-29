/* Scroll-spy for the fixed nav (ARCHITECT-PLAN §2 nav contract, §6: js/nav.js).
   One IntersectionObserver, state only: it sets aria-current="true" on the nav link
   of the section occupying the reading zone just below the fixed bar. No styles, no
   animation — nothing to reduce-guard (prefers-reduced-motion is irrelevant here);
   css/20-nav-hero.css renders the state. Links work without this file (JS-off safe). */
(function () {
  'use strict';

  var nav = document.querySelector('nav');
  if (!nav || typeof IntersectionObserver === 'undefined') {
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

  /* Bottom-of-page lock: a short final section can stop below the reading zone
     while the document bottom is in view; then the last link is current, and
     the observer defers (atBottom) until the page moves off the bottom. */
  var atBottom = false;

  function onScroll() {
    atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;
    if (atBottom) {
      activate(pairs[pairs.length - 1]);
    }
  }

  /* A section becomes current when its content enters the zone between 20% and
     35% of the viewport height — below the fixed bar, at the reading line. The
     IntersectionObserver callback also delivers the initial state on observe,
     so the hero marks "Start" active on load without any scroll. */
  var observer = new IntersectionObserver(
    function (entries) {
      if (atBottom) {
        return;
      }
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        for (var i = 0; i < pairs.length; i += 1) {
          if (pairs[i].section === entry.target) {
            activate(pairs[i]);
            break;
          }
        }
      });
    },
    { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
  );

  pairs.forEach(function (pair) {
    observer.observe(pair.section);
  });

  /* State only (aria flip), no styles touched. Runs before the async observer
     callback, so the bottom lock wins against stale zone entries. */
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Anchor guard: after an in-page jump, keyboard focus follows to the target
     section so Tab continues from there instead of re-entering the bar. The
     browser still performs the hash navigation itself (preventDefault not used). */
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
      for (var i = 0; i < pairs.length; i += 1) {
        if (pairs[i].section === section) {
          activate(pairs[i]);
          break;
        }
      }
    });
  });
})();
