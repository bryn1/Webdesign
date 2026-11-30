/**
 * viz.js — FE-C · the #flode pipeline stepper (MC 10286.32.2).
 * ONE IntersectionObserver advances the six li.stage nodes: each entering
 * stage gets .is-active and draws its inline-SVG connector via
 * stroke-dashoffset (the transition lives in css/50-motion.css).
 * Guard: under prefers-reduced-motion every stage gets .is-active at once and
 * the SVG stays static (no dash manipulation). No IntersectionObserver
 * behaves like reduce. Defensive by contract: no #flode/.pipeline or fewer
 * than two stages is a silent no-op — this file never throws.
 * Pure DOM + inline SVG: no canvas, no libraries.
 */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var ACTIVE = 'is-active';
  var DRAWN = 'is-drawn';
  var VIZ_ON = 'viz-on';
  /* Keep in sync with the rail breakpoint in css/30-konstant.css. */
  var DESKTOP_QUERY = '(min-width: 48rem)';
  var REDUCE_QUERY = '(prefers-reduced-motion: no-preference)';
  /* The owner directive 2026-11-30 pins this label exactly — bounded, invent no number. */
  var BACK_EDGE_LABEL = 'limited retries';
  var GAP = 6;          /* px the drawn line keeps clear of the card edges  */
  var BACK_DEPTH = 40;  /* px the back-edge curve dips below the rail       */
  var BACK_FROM = 4;    /* 0-based: stage 5 (Back-edge / limited retries)… */
  var BACK_TO = 1;      /* …curves back to stage 2 (Phases with profiles)  */

  function px(n) {
    return Math.round(n);
  }

  function svgEl(name, cls) {
    var el = document.createElementNS(SVG_NS, name);
    if (cls) {
      el.setAttribute('class', cls);
    }
    return el;
  }

  function init() {
    var pipeline = document.querySelector('#flode .pipeline');
    if (!pipeline) {
      return;
    }
    var stageNodes = pipeline.querySelectorAll('li.stage');
    if (stageNodes.length < 2) {
      return;
    }
    var stages = Array.prototype.slice.call(stageNodes);
    var hasMM = typeof window.matchMedia === 'function';
    var animate = hasMM && window.matchMedia(REDUCE_QUERY).matches;
    var desktopMQ = hasMM ? window.matchMedia(DESKTOP_QUERY) : null;

    pipeline.classList.add(VIZ_ON);
    /* Signal animate mode to css/50-motion.css (back-edge label fade lives
       there and may only hide content while this class is on — reduce/no-IO
       users keep the static, fully drawn rail). */
    if (animate) {
      pipeline.classList.add('viz-animate');
    }

    /* ONE connector layer only: viz.js is the sole drawer. Drop any stray
       svg inside .pipeline that is not our .svg-layer (e.g. a legacy static
       .pipeline-rail from markup) so two layers can never overlay the
       cards. Reuse a pre-existing .svg-layer, else create one; paths are
       always (re)built here so the file is idempotent. */
    var strays = pipeline.querySelectorAll('svg:not(.svg-layer)');
    Array.prototype.forEach.call(strays, function (s) {
      s.parentNode.removeChild(s);
    });
    var found = pipeline.querySelector('.svg-layer');
    var layer = (found && found.tagName.toLowerCase() === 'svg')
      ? found
      : svgEl('svg', 'svg-layer');
    layer.setAttribute('aria-hidden', 'true');
    layer.setAttribute('focusable', 'false');
    layer.setAttribute('preserveAspectRatio', 'none');
    if (!found) {
      pipeline.appendChild(layer);
    }
    var stale = layer.querySelector('.viz-paths');
    if (stale) {
      stale.parentNode.removeChild(stale);
    }
    var group = svgEl('g', 'viz-paths');
    layer.appendChild(group);

    var paths = []; /* paths[i] connects stages[i] -> stages[i + 1] */
    var backEdge = null;
    var backLabel = null;
    var i;
    for (i = 0; i < stages.length - 1; i += 1) {
      var connector = svgEl('path', 'connector');
      group.appendChild(connector);
      paths.push(connector);
    }
    if (stages.length > BACK_FROM) {
      backEdge = svgEl('path', 'back-edge');
      group.appendChild(backEdge);
      backLabel = svgEl('text', 'back-edge-label');
      backLabel.textContent = BACK_EDGE_LABEL;
      group.appendChild(backLabel);
    }

    function isDesktop() {
      return desktopMQ ? desktopMQ.matches : true;
    }

    /* Recompute the whole overlay from live layout: horizontal rail on
       desktop, vertical stack at phone widths; runs on load + resize. */
    function drawGeometry() {
      var pr = pipeline.getBoundingClientRect();
      var w = Math.max(px(pr.width), 1);
      var h = Math.max(px(pr.height), 1);
      layer.setAttribute('viewBox', '0 0 ' + w + ' ' + h);

      var desktop = isDesktop();
      var a, b, x1, y1, x2, y2;
      for (i = 0; i < paths.length; i += 1) {
        a = stages[i].getBoundingClientRect();
        b = stages[i + 1].getBoundingClientRect();
        if (desktop) {
          x1 = a.right - pr.left + GAP;
          y1 = a.top - pr.top + a.height / 2;
          x2 = b.left - pr.left - GAP;
          y2 = b.top - pr.top + b.height / 2;
        } else {
          x1 = a.left - pr.left + a.width / 2;
          y1 = a.bottom - pr.top + GAP;
          x2 = b.left - pr.left + b.width / 2;
          y2 = b.top - pr.top - GAP;
        }
        paths[i].setAttribute('d',
          'M ' + px(x1) + ' ' + px(y1) + ' L ' + px(x2) + ' ' + px(y2));
      }

      if (backEdge && backLabel) {
        a = stages[BACK_FROM].getBoundingClientRect();
        b = stages[BACK_TO].getBoundingClientRect();
        var midX, midY;
        if (desktop) {
          x1 = a.left - pr.left + a.width / 2;
          x2 = b.left - pr.left + b.width / 2;
          y1 = y2 = (a.bottom - pr.top) + GAP;
          if (b.bottom > a.bottom) {
            y1 = y2 = (b.bottom - pr.top) + GAP;
          }
          var dip = y1 + BACK_DEPTH;
          backEdge.setAttribute('d',
            'M ' + px(x1) + ' ' + px(y1) +
            ' C ' + px(x1) + ' ' + px(dip) +
            ' ' + px(x2) + ' ' + px(dip) + ' ' + px(x2) + ' ' + px(y2));
          backLabel.removeAttribute('transform');
          backLabel.setAttribute('text-anchor', 'middle');
          backLabel.setAttribute('dominant-baseline', 'hanging');
          backLabel.setAttribute('x', px((x1 + x2) / 2));
          backLabel.setAttribute('y', px(y1 + BACK_DEPTH * 0.75 + 8));
        } else {
          x1 = a.left - pr.left - GAP;
          y1 = a.top - pr.top + a.height / 2;
          x2 = b.left - pr.left - GAP;
          y2 = b.top - pr.top + b.height / 2;
          var dipX = Math.max(Math.min(x1, x2) - BACK_DEPTH / 2, 4);
          backEdge.setAttribute('d',
            'M ' + px(x1) + ' ' + px(y1) +
            ' C ' + px(dipX) + ' ' + px(y1) +
            ' ' + px(dipX) + ' ' + px(y2) + ' ' + px(x2) + ' ' + px(y2));
          midX = dipX + 12;
          midY = (y1 + y2) / 2;
          backLabel.setAttribute('text-anchor', 'middle');
          backLabel.setAttribute('dominant-baseline', 'central');
          backLabel.setAttribute('x', px(midX));
          backLabel.setAttribute('y', px(midY));
          backLabel.setAttribute('transform',
            'rotate(-90 ' + px(midX) + ' ' + px(midY) + ')');
        }
      }

      /* Dash lengths follow the new geometry. Only in animate mode: without
         it the paths keep their plain, fully drawn static look. */
      if (!animate) {
        return;
      }
      var all = paths.slice();
      if (backEdge) {
        all.push(backEdge);
      }
      all.forEach(function (p) {
        var len = 1;
        try {
          len = Math.max(Math.round(p.getTotalLength()), 1);
        } catch (e) {
          len = 1;
        }
        p.style.strokeDasharray = len + ' ' + len;
        p.style.strokeDashoffset =
          p.classList.contains(DRAWN) ? '0' : String(len);
      });
    }

    function drawIn(path) {
      if (!path) {
        return;
      }
      path.classList.add(DRAWN);
      path.style.strokeDashoffset = '0';
    }

    function activate(index, withMotion) {
      var stage = stages[index];
      if (!stage || stage.classList.contains(ACTIVE)) {
        return;
      }
      stage.classList.add(ACTIVE);
      if (!withMotion) {
        return;
      }
      if (index >= 1) {
        drawIn(paths[index - 1]);
      }
      if (index === BACK_FROM) {
        drawIn(backEdge);
      }
    }

    drawGeometry();

    var resizeTimer = 0;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(drawGeometry, 150);
    });
    if (desktopMQ) {
      if (desktopMQ.addEventListener) {
        desktopMQ.addEventListener('change', drawGeometry);
      } else if (desktopMQ.addListener) {
        desktopMQ.addListener(drawGeometry);
      }
    }

    if (animate && typeof window.IntersectionObserver === 'function') {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          activate(stages.indexOf(entry.target), true);
          io.unobserve(entry.target);
        });
      }, { threshold: 0.55 });
      stages.forEach(function (s) {
        io.observe(s);
      });
    } else {
      /* Reduce / no IntersectionObserver: every stage visible at once,
         connectors left fully drawn and static. */
      stages.forEach(function (s, idx) {
        activate(idx, false);
      });
    }
  }

  function start() {
    try {
      init();
    } catch (e) {
      /* Never throw: the story surface degrades to its CSS fallbacks. */
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
