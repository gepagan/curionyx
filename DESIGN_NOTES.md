# Curionyx — Design Notes

**Status:** Locked for v1 (`curionyx.com`)
**Process:** `antialgorithm` → `hallmark` (custom nocturnal monograph) → `gemini-frontend-design` + `gsap-scrolltrigger`

## 1. Anti-Algorithm Rejections
Before settling on any choice, we named and rejected the default picks for an esoteric/psychology site:
- **Rejected default 1 (SaaS Dark Template):** Split 50/50 hero with a glowing gradient orb, three equal glassmorphic feature cards, fake reader counts, and a newsletter modal. Rejected because Curionyx is a quiet study, not a growth funnel.
- **Rejected default 2 (Pop-Occult / Cyberpunk Cliché):** Pitch-black `#000` background, neon violet/cyan glows, gothic display fonts, star-field canvases, and dramatic "secret knowledge" taglines. Rejected because Curionyx is grounded in wonder, nuance, and sovereignty.
- **Rejected default 3 (Generic Editorial Cliché):** Cream paper + Cormorant Garamond + Inter + tracked-out uppercase eyebrows (`ESSAY · 8 MIN READ`) + arrow-glued CTAs (`Read essay →`). Rejected in favor of warm nocturnal charcoal-paper, sentence-case typography, and uncluttered margins.

## 2. Visual Direction — Nocturnal Monograph / Tactile Archive
- **Idea:** Treat `curionyx.com` as a dim, lamp-lit study with five distinct rooms (Threshold, Essays, Sound, Archive, Offerings) where reading, listening, and marginalia share one calm typographic architecture.
- **Surfaces & Palette (OKLCH tokens in `:root`):**
  - Ground (deep charcoal-paper): `oklch(0.145 0.006 60)` (`#161513`)
  - Secondary folio surface: `oklch(0.185 0.008 60)` (`#1f1d1a`)
  - Subtle interactive surface: `oklch(0.225 0.010 60)` (`#282521`)
  - Hairline rule: `oklch(0.32 0.012 65 / 0.52)`
  - Primary ink (warm parchment): `oklch(0.91 0.016 78)` (`#eae2d3`, contrast > 13:1)
  - Secondary ink (muted stone): `oklch(0.71 0.015 74)` (`#b2a898`, contrast > 6.5:1)
  - Single restrained accent (aged brass / antique amber): `oklch(0.74 0.115 74)` (`#c79d52`, contrast > 6.8:1)
  - Accent hover: `oklch(0.81 0.11 76)`
- **Tactile Paper Grain:** Subtle fixed SVG fractal-noise overlay (`opacity: 0.032`, `pointer-events: none`) giving the dark ground the matte tooth of charcoal rag paper rather than flat screen black.

## 3. Typography (Strict 2-Family, 3-Body-Size System)
- **Display & Wordmark:** `EB Garamond` (Google Fonts variable serif, weights 400–600 + italic for literary titles/citations; clear of Hallmark's banned and saturated lists).
- **Body & Interface:** `Hanken Grotesk` (Google Fonts variable sans-serif, weights 400–600, `font-variant-numeric: tabular-nums` for durations and reading times—no third monospace family).
- **Scale:**
  - Hero `<h1>`: `clamp(3.1rem, 6.4vw, 5.25rem)`, line-height `0.98`, tracking `-0.025em`
  - Navbar wordmark: `1.375rem` (`EB Garamond`, 500)
  - Body heading (`--text-heading`): `clamp(1.375rem, 2.1vw, 1.75rem)` (`EB Garamond`)
  - Body prose (`--text-body`): `1.0625rem` (`17px`, `Hanken Grotesk`, line-height `1.7`, measure `<= 65ch`)
  - Supporting metadata & nav (`--text-sm`): `0.875rem` (`14px`, sentence case, untracked—never `< 13px` above the fold)

## 4. Layout, Chrome & Motion
- **Container:** Capped at `1120px` and centered (`margin-inline: auto`), with `65ch` reading column on essay pages so wide 1920px displays expand the outer margins rather than stretching lines.
- **Navigation:** Single-line top bar across all five rooms with the `Curionyx` wordmark on the left and five plain sentence-case links (`Threshold`, `Essays`, `Sound`, `Archive`, `Offerings`) on the right. Active room indicated by a quiet brass underline.
- **Footer:** Sparse single-row architectural footer with wordmark, quiet colophon line, and room links.
- **Hallmark Floor Compliance:** Zero eyebrows, zero uppercase tracked labels, zero middle-dot meta strings, zero arrows glued to link text, zero decorative chips/badges, zero nested cards, zero em-dashes in copy, `overflow-x: clip` on `html`/`body`, instant `:focus-visible` brass outline, and `prefers-reduced-motion: reduce` support.
- **Motion (`GSAP + ScrollTrigger`):** Restraint first. Subtle scroll-triggered entrance (`opacity` + `14px` vertical settle via `ScrollTrigger.batch`) on archive items, room shelves, and essay sections, wrapped in `gsap.matchMedia()` for `(prefers-reduced-motion: no-preference)`. All content remains fully visible if JS is disabled.
