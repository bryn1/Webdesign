# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no build step — the owner's answer 2026-12-12 ("Statisk HTML/CSS/JS"), matching the Webdesign repo convention (one `index.html` per prototype, relative assets, no remote assets/CDN; a Google-Maps href is allowed).

## Users

Primary: visitors in the Karlskrona/Blekinge region (and art buyers online) who reach the page and want to **see and buy an original work** — decide within one visit whether a piece speaks to them and how to contact Linda. Secondary: existing fans arriving via her Konstrundan i Blekinge listing and Instagram (@processkonto-borttaget), and curators/organisers checking who she is.

## Product Purpose

A homepage that sells Linda Exempel's original collage paintings: present the works, show that they sell (Sålda archive), and convert interest into a direct contact (e-post/telefon). Success = a visitor can, within one screen-scroll, understand the art, see available and sold works, and reach Linda by a live tel: or mailto: link.

## Positioning

Original, one-of-a-kind collages — aquarell blandat med akryl i lager, med rivet papper, fotografiska fragment och ritade linjer; "berättelser i kollageform" — made in Karlskrona, and bought **directly from the artist**, no gallery in between.

## Operating Context

Linda exhibits at Konstrundan i Blekinge (Exemplögatan 1, 371 00 Karlskrona). Purchase path is direct contact (owner answer 2026-12-12: "Kontakt-väg, 'Pris lämnas efter kontakt'") — no cart, no webshop. New artwork photos arrive later and are dropped into `_assets/` + the gallery.

## Capabilities and Constraints

- One Swedish homepage; sections per `spec.md` section contract (hero, Konstverken/Till salu, Sålda, Om konsten, Om Linda/Besök, Kontakt, footer).
- Gallery built honestly around ONE real artwork photo (DRÖMMA-00) + detail crops + a "fler verk" state — owner answer 2026-12-12. Detail crops are presented as detaljer of the same work, never as separate works.
- No prices shown ("Pris lämnas efter kontakt") — owner answer 2026-12-12; no invented prices, sold-states are demo placeholders marked as such in spec.md.
- Sold-archive status "SÅLD" is a demo state until Linda supplies real sold works.
- No remote assets/CDN; every phone a live tel-link; email a mailto-link; readable with JS off; reduced-motion honored.

## Brand Commitments

- Visual truth source: the actual painting DRÖMMA-00 (ivory paper, mustard/ochre, lemon, vermilion red, powder blue, dusty rose, sage, charcoal pencil, torn-paper edges, handwritten captions) — binding per owner brief 2026-12-12 ("Abstract theme, aquarell mixed with acrylic art, layers, stories in kollage form").
- Real assets only: the black-and-white artist portrait and the real artwork photo (`_assets/`, attribution files beside both). People are never generated; generated imagery is never presented as Linda's work.
- Name/voice: Linda Exempel, Swedish first-person register; contact facts verbatim from her public Konstrundan i Blekinge listing.

## Evidence on Hand

- `_assets/linda-portrait.jpg` — real portrait (with ATTRIBUTION.md).
- `_assets/linda-konstverk2026.jpg` — real photo of DRÖMMA-00 (with ATTRIBUTION.md).
- `_assets/crops/` — detail crops of the same work (rects in CROPS.md).
- Public listing: bryn1/linda (real canon) (source of every fact; site links back).
- **Absent, must not be fabricated:** other artwork photos, real prices, real sold-statuses, testimonials, exhibition history beyond the Konstrundan listing, awards, opening hours.

## Product Principles

1. The painting is the design system — every colour, edge and motion reads from the real work.
2. Honest scarcity: one real work shown truthfully beats a wall of invented inventory.
3. Every contact point is one tap (tel/mailto), never text pretending to be a link.
4. Layers tell the story: the site's own composition borrows the collage method (paper, wash, torn edges), never illustrative decoration.
5. Nothing on the page Linda would not say herself.

## Accessibility & Inclusion

WCAG AA contrast on composited backgrounds, visible focus, one h1, reduced-motion and no-JS readable (Webdesign quality-gate contract).
