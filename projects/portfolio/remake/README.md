# portfolio/remake — production remake of sibbamala.com (MC 10286.32)

Static vanilla page, no build step: `index.html` + `css/` + `js/`. Preview from
`projects/portfolio/` with plain `python3 -m http.server`.

## What this folder is

The production build of the sibbamala.com remake: one English page (the owner
directive 2026-11-30 converted every visible string, title, meta description and
`lang` to English — same facts, byte-identical numbers), sections `#top #metod
#konstant #flode #specialisering #projekt #presentation #kontakt`, fixed 8-anchor
nav (English labels; ids FROZEN), the konstant bench block, the six-stage
pipeline visualization, repo cards, presentation strip, contact.

## Sources (nothing on the page comes from anywhere else)

- `../spec.md` — content canon (all `[V]` lines, the three keynumbers, contact
  channels). Facts and numbers are binding; since 2026-11-30 the page LANGUAGE is
  English — a faithful translation of the canon, no new claims, no invented numbers.
- `.audits/202611292047-86804f9f/out/ARCHITECT-PLAN.md` — the binding contract:
  §2 DOM/ids, §3 tokens + motion, §4 exact copy (its Swedish wording is superseded
  in LANGUAGE only by the owner's 2026-11-30 directive; the honesty rules are unchanged),
  §5 **bench honesty contract**.
- `.audits/202611292047-86804f9f/out/bench-numbers.json` — the ONLY bench source.
  Shown: 92,9 % (78/84, PRELIMINARY), vanilla 56 %, paired overlap 34, DeepSWE 113
  ongoing, model qwen3.8-flash-next, official swebench F2P/P2P grading. The retired pre-v0.2.0
  headline figure (quoted from the first campaign, not reproduced here — the
  point is the ban, not the number) and any first-campaign-vs-v0.2.0 A/B
  framing are FORBIDDEN (not context-equivalent). Grep-to-zero: the retired
  figure's digits must not appear anywhere in this tree.
- Fetched READMEs: `bryn1/konstant` (site copy uses the README, not the stale GH
  API description) and `bryn1/talkshow` (blcc card; kernel compilation explicitly
  out of scope). Latest strip: the GitHub API's own repo descriptions, trimmed.
- The presentation deck title `"Autonom AI-OS"` is kept as the work's published
  proper name (a name, not body copy).

## File ownership (build wave + 2026-11-30 English/motion pass)

- FE-A: `index.html`, `css/00-tokens.css`, `css/10-base.css`, this README.
- FE-B: `css/20-nav-hero.css`, `css/40-repos.css`, `js/nav.js` (nav/hero/cards/contact).
- FE-C: `css/30-konstant.css`, `css/50-motion.css`, `js/viz.js`, `js/reveal.js`
  (bench block, pipeline, the one IO motion mechanism — reduce-guarded, JS-off safe).

## Motion (ONE mechanism, deepened 2026-11-30)

IntersectionObserver reveal (`js/reveal.js` + `css/50-motion.css`) deepened, zero
dependencies: `[data-stagger]` children cascade inside a revealed section
(60 ms steps, capped < 500 ms start span); the pipeline connectors draw
themselves via `stroke-dashoffset` as stages activate (`js/viz.js`, instantly
full under reduced motion); the hero headline words lift+fade once at load (CSS
animation); `js/nav.js`'s existing scroll handler toggles `html.nav-condensed`
and `css/20-nav-hero.css` shrinks/strengthens the bar (reduce-inert, no layout
shift — transform/opacity + a fixed bar only). `prefers-reduced-motion` and
`html.no-js` both collapse everything to the instant final visible state.

## Key DOM hooks (styling contract, documented at each use site in the HTML)

- `--nav-height` (10-base.css) — the fixed bar height; anchor targets clear it via
  `scroll-margin-top`.
- `#flode .pipeline`, `ol.stage-list`, `li.stage` (`h3` + `p.stage-label`) — the
  stage rail FE-C animates with `.is-active`; js/viz.js creates the ONE
  `svg.svg-layer` connector layer inside `.pipeline` (never two).
- `article.card`, `.card-grid`, `.repo-strip`, `.keynumbers`, `.bench` — the surfaces
  FE-B/FE-C style; `.bench-flag-preliminary` (PRELIMINARY) must keep equal visual
  weight with `.bench-number`.
- `[data-reveal]` sections, `[data-stagger]` cascade children, `.hero-word` spans —
  the motion hooks above; all inert without JS or under reduced motion.
- `css/00-tokens.css` is the ONLY file with hex colors (design-baseline verbatim);
  every other file uses tokens only.
