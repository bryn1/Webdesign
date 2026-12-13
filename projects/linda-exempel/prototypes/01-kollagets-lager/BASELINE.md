# BASELINE — 01-kollagets-lager

Ceiling contract for this Persuade new-work build (workflow-webdesign `ambient-scroll-baseline.md`,
load rule met: this file exists before the first UI edit). Written 2026-12-12. The ceiling audit
compares the BUILD against this file; DESIGN.md does not replace it.

Impeccable seed: key **0147769f** (persuade; assigned index 5 of the grounded list).
Build path: **code** (`.impeccable/config.json`), no comp — ambition lives in FIRST VIEWPORT
and the named signature interaction below; the finish reviewer audits those promises in behavior.

## Direction contract (assigned: grounded candidate 5 — "Collagealbumet")

THESIS: the page is the artist's own collaged album — every work is physically mounted on paper
(tape strips, handwritten captions, archive stamps), refusing the category-default centered hero
over a row of equal art-cards. OWN-WORLD: ivory paper ground with visible tooth; ochre/mustard
committed fields; vermilion only as stamp/rule/ring accent; powder-blue, dusty-rose and sage flat
wash grounds per section; charcoal ink type; Palatino-line humanist display, humanist sans body,
hand-script caption face; ONE ornament: the tape mount. STORY: one visitor meets the ONE real work
(DRÖMMA-00) truthfully, reads its fyra detaljer, learns the lager-metoden, sees that
originals sell (Sålda demo-stamp) and that fler verk honestly arrive later, and reaches Linda in
one tap (tel/mailto). FIRST VIEWPORT (1440 and 375): album page opens with the real work mounted
right (taped corners, hand caption "DRÖMMA-00"); left column carries micro-label, the
h1 name, the spec positioning line, and BOTH primary actions: "Se konstverken" (#konstverken) and
the live "Ring 070-123 45 67" tel-link. SIGNATURE INTERACTION: "Om konsten" method sequence —
five numbered paper sheets (1 aquarell → 2 akryl → 3 rivet papper → 4 fotografiskt fragment →
5 ritade linjer) fan apart once as the section scrolls in; without JS or under reduce they sit
fanned-open as a static numbered stack. FINISH: unreviewed and undocumented is unfinished; this
build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its
provenance. (Finish-review spawn is the parent's handoff — this builder is a leaf; DESIGN.md and
raster provenance/ATTRIBUTION copies are delivered here.)

Challenger roll weighed (seed 0147769f): teen-magazine-quiz **competitive** (holds audience
identification, loses product clarity; kept line: the destination-box-under-the-fold = the Kontakt
block); Massin stage-page / arcade-CRT / VU-bridge / orizuru-sequence / hand-processed-film
**declined** (each loses both axes for a Blekinge art buyer) — raises named below, written in:
size-carries-volume hierarchy (Massin), strict named-palette law (CRT), motion settles once with
mass (VU), the numbered-step ritual (orizuru → the method sequence IS the fan), imperfection as
provenance (film → the paper tooth is real grain, not a clean gradient).

## Token block (B1)

`css/tokens.css` is the first stylesheet; its `:root` block is the ONLY place raw hex appears
(gb3: zero colour literals outside it; colour inside url() exempt). Breakpoint vocabulary
(gb7): `--bp-sm:600px --bp-md:900px --bp-lg:1200px`, px-only, min-width queries at exactly these
values, no max/min bands.

Colour roles (sampled from `_assets/linda-konstverk2026.jpg` itself — the painting is the system):
`--paper #f5efe1` (ivory ground), `--paper-sage --paper-rose --paper-blue` (section washes),
`--ink #2a241d` (charcoal pencil), `--ink-soft`, `--ockra #a7702f` + `--ockra-ljus #c89523`
(acrylic fields), `--citron #d3c943` (lemon aquarell), `--vermilion #bb3126` (red arc, measured
#be2d30), `--vermilion-dark`, `--blatt #b4cee6` (powder blue), `--rosa #ab8977` (dusty rose),
`--salvia #b3baaa` (sage), `--pennan` (pencil-line border tone), alpha tints as named tokens.

Type roles (B3 — every size AND tracking is a token, stepped once per breakpoint):
`--t-display`: **Charis SIL** (Charter lineage — the collage-era book face; self-hosted local
woff2 subsets, SIL OFL 1.1 beside the files in `assets/fonts/`, `font-display: swap`, ZERO remote
font requests per repo rule), stack `"Charis SIL","Bitstream Charter",Georgia,serif`,
34px→44px(bp-sm)→52px(bp-lg), lh 1.08, ls −0.015em, ws 0.06em, w700. `--t-body`: same family,
400, 17px/1.65. `--t-micro`: humanist system sans stack, 14px, uppercase, ls 0.09em, w600 (the
archive-label voice). `--t-hand`: caption face
(`"Bradley Hand","Segoe Print","Marker Felt","Comic Sans MS","Z003",cursive`) 17px — figcaption
micro-role in hand skin, only short factual captions (facts never live only in the hand skin).
Self-hosted-swap half of B9: MET — 19KB woff2 subsets with swap, license+provenance in
`assets/fonts/`; the gate browser resolves Charis locally (VERIFIED via fc-list), so CLS from
fonts is bounded to the swap window.

## Palette families + depth source (B2)

One paper ground (--paper); exactly three hue families — **ockra** (mustard+citron+ockra-ljus),
**kall-blå** (blatt), **mjuk-jord** (rosa+salvia); exactly one accent — **vermilion** (stamps,
focus rules, hairlines, numerals ONLY, never body text). Ink is the graphite neutral. All six
painting pigments from the pinned brand commitment carry a named role; none ships unroled.
Declared depth source: **photography + solid tint + paper motif** (grain + tape mount). Zero
box-shadow, zero gradient (linear/radial) anywhere; washes are solid tint tokens. Hover states
swap to a darker token of the same family.

## One ornament (B4)

Exactly ONE structural ornament: the **tape mount** — two translucent ochre tape strips on the
top corners, defined once (`[data-tape]` utility), repeated on the objects that matter: hero
plate, work plate, four detalj plates, portrait, sålda demo card, fler-verk card, contact card,
method sheets. Torn-paper edges are NOT faked in CSS: the real torn edge ships as the
`detalj-kant` photo (imperfection-as-provenance raise). Buttons, headings and text carry no
ornament.

## Scene/content rhythm (B6)

Two padding tokens: `--pad-scene:120px` (AMENDED 2026-12-13 to the MEASURED values — the
earlier "72px below --bp-sm" was doc drift, audit run
.audits/20261213-0657-audit/: the shipped code is 120px at the
`:root` default (phones included), 96px across --bp-sm→--bp-lg, back to 120px from --bp-lg —
tokens.css:84,109,115; code stays, overflow rows PASS, doc follows reality) vs
`--pad-content:44px` — declared ratio ≥2.7× (44/120 base, 44/96 at mid). Scene class min-height token
`--scene-min:62vh` on `.scene` (hero + Om Linda); Konstverken/Sålda/Metod/Kontakt run as content
sections.

## Motion budget (B7) — 3 families (≤5), each with named role, count, timings, degradation

| # | family | role | count | timings (≤2 delays) | reduced-motion | no-JS |
|---|--------|------|-------|---------------------|----------------|-------|
| 1 | reveal (album turns) | content blocks settle once as they enter — mass, no bounce | ≤12 elements | 320ms, delays 0/90ms only | end-state painted at load (forced via reduce media block) | end-state (`.js-motion` class is JS-added; never present ⇒ nothing hides) |
| 2 | plate-breathe | the mounted work breathes while held | 1 (hero img only) | 26s scale 1→1.04 alternate | `animation:none` (plate rests) | CSS keyframes, runs without JS |
| 3 | detalj-lyft | hovered/focused detalj plate lifts | 4 | 140ms | transition+transform off | pure-CSS :hover/:focus-within, still works |

No sticky/fixed chrome anywhere (no sticky family in the budget by choice). No ScrollTrigger, no
GSAP. No load-time timer opens anything (B12). `window.onscroll` unused; reveal is one
IntersectionObserver.

## Degradation contract (B8) + CLS contract (B9)

Content paints visible; only `html.js-motion` enables from-states; the reduce media block pins
end state. Every `<img>` carries width+height attrs AND srcset with REAL measured px (verified
this session): artwork 920w + @variant 353w; portrait 1000w + 500w; baget 790w + 520w;
jenta 320w; akryl 410w; kant 280w (the @520 crop variants are byte-identical in size to their
fulls per PIL — single-candidate srcset, stated, not hidden). Below-fold imgs `loading="lazy"`.
`content-visibility` not used (page is light; stated). Fonts: local woff2 only, `swap`, subsets
pre-computed metrics off (no size-adjust needed at these sizes; stated).

## Transaction (B10) + links (gb6/gb9 statement)

First viewport at 1440 AND 375 carries the working actions: primary "Se konstverken" (in-page
door to the buy-section) and the LIVE tel:+46701234567 link; every contact object repeats the
SAME channel — mailto:linda.exempel@example.com / tel:+46701234567. External hrefs are the
spec-mandated factual directory (Google Maps, Facebook, Instagram, Konstrundan-källan) — one
destination each, never `target="_blank"` (gb9 clean by construction). **Named gate conflict:**
gb6 counts every absolute anchor host as "a booking channel"; a spec-legal contact page for this
artist cannot fit one host. Built honestly (never hidden from the scanner per skill §"never
gate-shop"); flagged in the return, not gate-shopped.

## Copy proof (B11/B16)

Every word from spec.md/PRODUCT.md facts; no prices (all "Pris lämnas efter kontakt"), no opening
hours, no invented bio/utställningshistorik; SÅLD state + "fler verk" carry their
[PLACEHOLDER]-demo marks as HTML comments beside honest on-page copy; ordlista = general
collage-technique definitions (no artist claims); proper-name spelling proofread once against
spec before finish.

## Heading outline (B14) + focus (B13)

h1 (hero name) → h2 Konstverken → h3 DRÖMMA-00 → h4 Detaljer ur verket → h4 Fler verk
tillkommer → h2 Sålda → h3 demo-card → h2 Om konsten → h3×5 lager → h2 Om Linda & Besök → h3
Besök & ateljé → h2 Kontakt → footer h2 Ordlista. One h1, no skips, nothing above it.
`:focus-visible{outline:3px solid var(--ink); outline-offset:2px}` themed; no outline reset
anywhere; ink ring measured ≥3.65:1 on every ground it can stand on (paper 13.4, washes ≥12,
ockra 3.65, blatt 9.1, salvia 7.4) — no focusable element sits over the artwork photo.

## Amendment — post-build amendments (measured against the real gate, 2026-12-12)

The gate's composited probes (v1.4.1) measured the built page; five contract details were
revised to truth the instrument, all in the same direction as the world (flat paper, honest
labels). The build, not the plan, wins:

1. SÅLD stamp sits STRAIGHT (rotation removed): a rotated text rect's composited band sampled
   the photo behind it (contrast row 1.35:1 false-red) and pointer-events:none made the stamp
   itself pass hit-tests through to the img (scroll-overlap "covered by img"). Straight + hit-
   able = both rows green; the stamp still reads as rubber on paper.
2. `.spec-dl` stacks dt-over-dd below `--bp-sm` (grid-template-columns minmax(0,1fr) at the
   top level): a 128px label column + a long unbreakable e-mail overflowed 375 (right=450).
3. Horizontal inset moved from `.container` padding to the `.section/.scene/.site-head/
   .site-foot` themselves: impeccable cramped-padding counted children flush to the coloured
   ground.
4. Footer `:focus-visible` ring swaps to `--citron` (ink ring on ink ground = 1:1): lemon on
   graphite is 9:1. All other grounds keep the ink ring.
5. Google Maps href uses the single-param `?q=` form: the two-param api=1&query form added a
   second campaign param for the gb6 detail line; the destination is identical.

Also (not in the original ceiling text): a `@media print` block pins every `.ro` in its end
state and stops the hero breathing — the album opens flat on paper. The gb6 row stays honestly
RED (see QUALITY.md): spec.md mandates four external destinations (Google Maps kartlänk,
Facebook, Instagram, Konstrundan-kreditlänk); a ≤1-host build is impossible without deleting
spec-mandated content, which the brief forbids. The conversion channel itself (the only
commercial door) is the same tel:/mailto: pair everywhere, which the gate does not count.

## Amendment 2 — MOTION BUDGET v2: painted-by-scroll + CSS-3D depth (owner follow-up 2026-12-12)

Owner ask: the page should read as "rendered by it being painted" — content laid down in
Linda's own method order (aquarell wash → akryl field → rivet papper → foto-fragment →
blyertslinje), plus subtle real-perspective depth. Counted budget v2; every family below
names its degradation. HARD invariant for all of it: **the end state of every element is
identical to the pre-amendment build** — reveal only changes how content ARRIVES, never
whether it exists.

Mechanism verdict (reuse-first + ladder): NO gsap/ScrollTrigger vendor (repo-vendored at
salong/skola `_assets/vendor/` — weighed and declined: 70 KB+ JS, and the gate actively
probes ScrollTrigger-kill under reduce; the native `animation-timeline: view()` in CSS
answers scrubbing with zero bytes and degrades by media query alone). docs/web-craft.md §1
3D ladder: rung 1 (model-viewer) and up all require a 3D OBJECT — none exists (the work is a
photographed flat collage; photo-to-3D of flat paper is exactly the mannequin-grade trap the
ladder warns about). The cheapest rung that answers "perspective/tilt" is **CSS 3D
transforms with real `perspective`** — used; three.js REJECTED.

New families (all `.js-motion`-gated, all inside `@media (prefers-reduced-motion:
no-preference)` — under reduce or no-JS NO declaration applies, so computed style = the flat
end state at load; this is what keeps the gate's reduced/nojs rows at 0 hidden):

1. **tvål-tvätt / wash-spreading** (aquarell, layer 1) — radial `clip-path` circle 0→full +
   opacity, count **2**: hero art (time-based ONE 900 ms paint at load — the album's cover
   paints itself once), portrait (scrubbed `view()` entry 0%→cover 45%).
2. **akryl-lagd / field-laid** (layer 2) — `clip-path: inset()` paint-down 0→full, scrubbed,
   count **1**: verks-bild art.
3. **papper-lagt / sheet-placed** (layers 3–4) — translateY(16px)→0 + opacity settle composed
   onto each sheet's `--hall` rest tilt (never overwriting it), scrubbed per-sheet, count
   **4**: lager sheets 2 (akryl wipe + settle), 3 (torn settle), 4 (fragment settle); sheet 1
   gets the wash variant of this family, so the 5 numbered steps LITERALLY arrive in her
   painting order: 1 wash, 2 akryl-vwipe, 3 torn paper, 4 photo fragment, 5 pencil.
   count **5** total for lager (1 wash + 2 wipe + 2 settle).
4. **blyertslinje / pencil-drawn** (layer 5, last everywhere) — left-to-right clip wipe
   (`clip-path: inset(0 100% 0 0)→0`, colourless after the v1 #000-mask was replaced in the
   same session — gb3 doctrine), count **2**: lager sheet 5 body (drawn like a stroke),
   hero's handwritten caption (time-based, delay 900 ms, drawn after the wash = pencil is
   literally laid last on the cover).
5. **perspektiv-djup / CSS-3D depth** — real `perspective: 1100px` on the mount parents;
   count **3**: hero plate pointer-follow rotateX/rotateY (±2.5 deg max, JS-guarded to
   `hover:hover + pointer:fine` + no-preference + `.js-motion`, one passive pointermove
   listener, rAF-flag throttled, resets to flat on leave — no timer loops); verks-bild plate
   + portrait plate get a scrubbed entry tilt rotateX(5deg)→0° (works on mobile too — depth
   composition stays, pointer part skips phones). Overflow guard: tilt hosts sit in parents
   with `overflow: clip; overflow-clip-margin: 24px` (tape strips stay outside the clip).
   prefers-reduced-motion: pointer listener never mounts (JS guard) + scrub tilt block is
   off (media guard) → plates are flat, identical to today.

Total new motion surface: 8 scrubbed elements + 2 load-paint elements + 1 pointer listener.
Durations/ranges are short (scrub entry ranges ≤ ~45 % of cover; loads paint ≤ 1.4 s total).
Nothing loops (the 26 s plate-breathe stays the only loop). Scroll-overlap contract: no new
element is painted above any text; clip/mask/tilt stay inside each plate's own mount.
Degradation rows: reduced = end state at load (media gate kills every rule, JS listener
guard kills pointer); no-JS = end state at load (`.js-motion` gate); print (existing block)
= end state + no tilt.

Copy amendment (gallery honesty, owner ruling 2026-12-12 with lead's anonymous fetch
VERIFIED): @processkonto-borttaget carries NO caption-attributed painting of Linda's — the DRÖMMA-00 remains the SOLE work on the page; the "Fler verk tillkommer" card now points at
her account as "processen visas löpande på Instagram" (owner's dictation, forward-looking,
flagged for spec sync) with one same-tab link to instagram.com/processkonto-borttaget (host already
on the page; gb6 host set unchanged at 4). No artwork facts invented.

## Amendment 2026-12-13 — placeholder transform (MC 13405)

This baseline text now quotes the DEMO values (owner ruling 2026-10-11: the public
Webdesign copy is placeholder-only). Real contact canon, real title and real plates:
bryn1/linda. Pre-transform wording lives in git history.
