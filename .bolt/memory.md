# Project memory

## Product intent & audience

- Interactive digital catalog + Instagram visual identity for a workwear business (user's father's business).
- Target customers: butchers and bakers.
- Goal: practical, direct product listing with quick contact access — not design-heavy.
- All listed products are real and currently sold; remaining photo slots to be filled as real photos become available.

## Brand personality & voice

- Straightforward, no-frills, utilitarian — function over flourish.
- Spanish language throughout the UI.
- "Ir al grano" — concise, product-focused, easy to consult.

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons (per `.bolt/prompt`).
- Simplified layout: brief header (logo + short description) → catalog → contact. No illustrated cover or editorial/decorative sections.
- Product cards: compact, name, category, colors, "Consultar" button — minimal vertical footprint.
- Photo placeholders kept small/unobtrusive; when real photos exist, per-product gallery with comfortable spacing.
- Contact info (phone + WhatsApp) always visible, not behind a tab.
- Mobile-first; expected to be viewed via Instagram link.
- Avoid hero images, decorative illustrations, visual distractions.
- **Palette: unified greens + cream/neutral tones only.** No orange/terracota accents anywhere.

## Decisions, constraints & rationale

- Contact: phone **2262 492570** + WhatsApp direct link.
- Product catalog (8 items) with colors/materials:
  - **Remeras clásicas**: blanco, negro, azul, gris, gris melange, gris topo, verdes, bordo — gallery shows 2 photos (second photo removed per user request).
  - **Buzo cuello redondo**: algodón y acetato; blanco, negro, azul, rojo, verde — has 1 photo.
  - **Camperas** (DB name: "Chaquetas"): blanco, negro, azul, rojo, verde — has 2 photos; local fallback catalog renamed to "Chaquetas" to match DB.
  - **Delantales**: múltiples colores (a consultar).
  - **Pantalones náuticos**: blanco (tela arsiel), negro, azul.
  - **Delantal de mujer (ponchito)** — now has 2 photos (two-photo upload, order preserved in gallery).
  - **Cofias**.
  - **Camperas de abrigo**.
- Product photos persist via a database; DB is source of truth for images/product names — UI content changes require DB update (plus a matching local fallback catalog), then Publish → Update for the public link.
- Removed illustrated portada and decorative editorial section; replaced terracota accents with green palette (both per user request).

## Open questions & assumptions

- Delantales colors not yet specified ("a consultar").
- Photos still pending for Cofias, Camperas de abrigo, Pantalones náuticos (and possibly others).
- No pricing shown; consultation-based sales model assumed.
- Exact green shade(s) not specified; may need refinement.
- Whether the removed remeras photo is deleted permanently or just hidden from display is unresolved.
- Catalog naming inconsistency: UI previously used "Camperas", DB uses "Chaquetas" — confirm which label the user prefers going forward.