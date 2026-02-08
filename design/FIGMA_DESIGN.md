Figma Design Brief — Fake News Detector

Goal:

- Create a clean, modern, mobile-first UI for the Fake News Detector. Fully responsive across breakpoints.

Primary objectives:

- Clear input area for text and image uploads
- Prominent language selector
- Fast, clear Analysis Result card with verdict, confidence bar, explanation, and optional extracted text
- Accessible color palette with clear semantics for `real`, `fake`, and `suspicious`

Color palette (proposed):

- Primary: #0EA5A4 (Teal) — interactive buttons and accents
- Primary Dark: #0B8F8A
- Background: #F8FAFC (very light)
- Surface: #FFFFFF
- Text Primary: #0F172A
- Success (real): #16A34A
- Danger (fake): #EF4444
- Warning (suspicious): #F59E0B

Layout / components:

- Top navigation: logo left, short description right (collapses to stacked on small screens)
- Main content: two-column card (text input | image upload) on md+, stacked on sm
- Action buttons: full-width on small screens, inline on larger
- Result card: full-width below inputs; uses color-coded verdict pill and horizontal confidence bar

Responsive rules:

- Mobile (<=640px): single column, large tappable buttons, 16px padding
- Tablet (641–1024px): two columns for inputs, result below
- Desktop (1025px+): centered container max-width 1024px, subtle shadow on cards

Figma notes for designer:

- Build frames for Mobile (360x800), Tablet (768x1024), Desktop (1366x768)
- Define styles: H1 (36/44), H2 (28/36), Body (16/24), Small (12/16)
- Create color swatches and components for Button, Card, Input, Select, and Result Badge
- Export icons as SVGs into `frontend/public/assets/` with filenames `logo.svg`, `icon-upload.svg`

Export plan (for developer):

- Provide SVGs for logo and upload icon
- Export a small style guide PNG with palette and typography text samples

Deliverables in this repo:

- `design/FIGMA_DESIGN.md` (this file)
- placeholder assets in `frontend/public/assets/` for initial implementation

Designer: start in Figma using the above frames and styles, then share a public link or export assets.
