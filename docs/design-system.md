# Design system

The visual language is **calm, precise and technical**: a geometric blue mark, a
blueprint grid, generous whitespace and a single accent blue. No stock photography,
no decorative illustration clutter, no gradients-for-the-sake-of-gradients (the only
gradient text is the hero headline).

Everything is driven by tokens in `frontend/app/globals.css` and exposed to Tailwind
in `frontend/tailwind.config.ts`. Components use semantic classes (`bg-card`,
`text-muted-foreground`, `border-border`) — never raw hex values, except inside
brand assets and the OG image.

---

## 1. Logo

### The mark

A geometric **"E"** built on a 40×40 grid: one vertical spine and three arms that
grow progressively longer. The growth reads as *progress* (a small step becoming a
longer reach) without resorting to a graduation cap, book or pencil — the three
overused education clichés.

```
        x=10   16                     40
y=9.5   ┌──┐
        │  │┌────────┐                spine + top arm (short)
y=18    │  │   ┌─────────────┐        middle arm (medium)
        │  │
y=26.5  │  │      ┌────────────────┐  bottom arm (long)
        └──┘
```

| Element | Spec |
| --- | --- |
| Grid | 40 × 40, 2px corner radius on bars (scaled) |
| Spine | `x 10 → 14`, `y 9.5 → 30.5`, r 2 |
| Arms | 4 units tall, starting at `x 16`, widths 8 / 10.5 / 13 |
| Tile | 40 × 40, radius 11 (≈27.5%), fill `#2563EB` |
| Tile sheen | white at 8% over the top 13 units |
| Tile border | white at 12%, 1px inset |
| Mark colour | white on the tile; `currentColor` for mono |

### Lockup

`Brand` = mark + `EDUNOVA` wordmark, uppercase, 15px, semibold, tracking `0.18em`,
gap ≈ 10px. The wordmark is decorative when the mark is already labelled
(`aria-hidden` mark + real text), and a visually-hidden "EDUNOVA" is provided when
only the mark is shown.

### Variants

| Variant | Use |
| --- | --- |
| `brand` | default: blue tile, white mark, dark wordmark |
| `inverse` | dark surfaces: blue tile, white mark, white wordmark |
| `mono` | single-colour print/watermarks: `currentColor`, no tile |

### Assets

- `app/icon.svg` — favicon / browser icon (64 × 64 equivalent)
- `app/apple-icon.png` — 180 × 180
- `public/icon-192.png`, `public/icon-512.png` — manifest icons (maskable-safe padding)
- `public/og.png` — 1200 × 630 Open Graph card

Minimum clear space around the lockup: the height of the "E" spine (≈ the tile
height ÷ 2). Minimum tile size: 24px (below that, use the mark alone, no wordmark).

---

## 2. Colour

### Brand

| Token | Light | Dark | Notes |
| --- | --- | --- | --- |
| Primary | `#2563EB` | `#3B82F6` | brand blue; buttons, links, active states |
| Primary foreground | `#FFFFFF` | `#0A111E` | dark mode uses navy-on-blue for AA contrast |
| Navy | `#0F172A` | — | dark section base, inverse buttons |
| Navy deep | `#0B1220` | — | hero/robotics/CTA panels, page background in dark |

### Semantic tokens (HSL variables)

| Token | Light | Dark |
| --- | --- | --- |
| `--background` | `#F8FAFC` | `#0A111E` |
| `--foreground` | `#0F1729` | `#F8FAFC` |
| `--card` | `#FFFFFF` | `#111B2D` |
| `--muted` | `#F1F5F9` | `#1A2333` |
| `--muted-foreground` | `#5D6F89` | `#94A3B8` |
| `--border` / `--input` | `#E1E7EF` | `#26354A` |
| `--accent` | `#DCEBFE` | `#1F2E47` |
| `--success` | `#137638` | `#20B657` |
| `--destructive` | `#DC2828` | `#BB2A2A` |
| `--ring` | `#2563EB` | `#3B82F6` |

Supporting accent hues are used only as *tints* inside demo course covers
(sky, violet, indigo, emerald, amber, cyan, rose at 10–16% opacity) so the catalog
stays scannable without diluting the brand blue.

### Contrast (measured)

| Pair | Ratio | Level |
| --- | --- | --- |
| Body text on background (light) | 17.1 | AAA |
| Muted text on background (light) | 4.9 | AA |
| Primary on card (light) | 5.2 | AA |
| White on primary (light) | 5.2 | AA |
| Success text on success tint (light) | 4.8 | AA |
| Body text on background (dark) | 18.1 | AAA |
| Muted text on background (dark) | 7.4 | AAA |
| Primary on card (dark) | 4.7 | AA |
| Navy on primary (dark) | 5.1 | AA |
| White on navy deep | 18.7 | AAA |
| `slate-300` on navy deep | 12.6 | AAA |

Colour is never the only carrier of meaning: status pills pair a dot with a label,
form errors pair red with descriptive text, demo content pairs amber with the word
"Demo".

---

## 3. Typography

**Geist Sans** for UI and prose, **Geist Mono** for code, file names and numeric
metadata. Both are self-hosted through the `geist` package (`next/font/local`),
so there is no external font request and no layout shift.

| Role | Size / line-height | Weight | Tracking |
| --- | --- | --- | --- |
| Display (hero h1) | 37.6 → 68px responsive | 600 | −0.03em |
| Page title (h1) | 32 → 46px | 600 | −0.02em |
| Section title (h2) | 30 → 44px | 600 | −0.02em |
| Card title (h3) | 15–18px | 600 | normal |
| Body | 15–17px / 1.6 | 400 | normal |
| Small body | 13px / 1.6 | 400 | normal |
| Label / UI | 12.5–13.5px | 500 | normal |
| Eyebrow | 11–12px uppercase | 600 | 0.16em |
| Micro / meta | 9–11px | 500 | 0.12em where uppercase |

Rules:

- Headings use `text-balance`, paragraphs use `text-pretty`.
- Line length is capped (`max-w-2xl` / `max-w-3xl`) rather than relying on container
  width.
- Uppercase is reserved for eyebrows, badges and table-like metadata.
- No text below 9px anywhere; body copy never below 12px.

---

## 4. Spacing, radius, elevation

- **Spacing:** 4px base step with an 8px rhythm (`gap-2` = 8, `gap-4` = 16,
  `p-6` = 24, section padding `py-20`–`py-28`).
- **Radius:** `--radius` = 12px. Buttons 8px (`rounded-lg`), cards 12–16px
  (`rounded-xl`, `rounded-2xl`), pills fully round, large panels 28px.
- **Elevation:**
  - `shadow-card` — 1px contact + soft 24px falloff (cards, dropdowns)
  - `shadow-elevated` — 64px falloff (hero preview, sheets, popovers)
  - `shadow-glow` — blue halo for feature emphasis (used sparingly)
- Borders are always 1px `--border` at 60–80% opacity to keep edges quiet.

---

## 5. Components

| Component | File | Notes |
| --- | --- | --- |
| `Button` | `components/ui/button.tsx` | 6 variants × 6 sizes, `asChild` for links |
| `Card` | `components/ui/card.tsx` | header/title/description/content/footer slots |
| `Badge` | `components/ui/badge.tsx` | default, outline, secondary, success, demo, inverse |
| `Input` / `Textarea` / `Label` | `components/ui/*` | invalid state styling, shared focus ring |
| `Sheet` | `components/ui/sheet.tsx` | Radix Dialog, slide-in mobile drawer |
| `DropdownMenu` | `components/ui/dropdown-menu.tsx` | includes checkable item |
| `Separator`, `Skeleton` | `components/ui/*` | layout + loading primitives |
| `Brand` / `LogoMark` | `components/brand/brand.tsx` | three variants |
| `ThemeToggle`, `ThemeSegmented` | `components/shared/*` | dropdown + 3-up segmented control |
| `LocaleSwitcher` | `components/shared/locale-switcher.tsx` | header (compact) and footer (full) variants |
| `SectionHeading`, `PageHeader` | `components/shared/*` | eyebrow / title / description rhythm |
| `CourseCard` | `components/academy/course-card.tsx` | demo badge, category tint, lesson meta |

### Interaction patterns

- Hover: borders get a hint of primary (`border-primary/25`), cards lift 1px.
- Focus: 2px ring at `--ring` with 2px offset — visible on every interactive element.
- Press/active: no scale bounce; colour only.
- Motion: `fade-up` (600ms, `cubic-bezier(0.16,1,0.3,1)`) for hero entrance
  (staggered 80ms), `fade-in` for tab panels, no looping animation except an
  optional float. All disabled under `prefers-reduced-motion`.

---

## 6. Layout & responsive rules

- Max content width: `1280px` (`max-w-7xl`), gutters 16 / 24 / 32px.
- Breakpoints: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.
- Navigation switches to the drawer below `lg` (1024px); the header is 64px on
  mobile and 72px on desktop.
- Verified with a headless browser at **360, 390, 430, 768, 1024, 1280, 1440 px**
  across all three locales and both themes: `scrollWidth === innerWidth`, no
  horizontal scroll anywhere.
- Long translated strings are the main risk: Russian labels are the longest, so
  buttons and nav items use `whitespace-nowrap` only where space is guaranteed, and
  grids reflow instead of truncating prose.
- Landing sections use the `section-viewport` utility (`min-height: 100svh`,
  flex column, vertically centred) so every block reads as its own screen with
  its own background/border. Section ids stay on the `<section>` element, so
  nav links (`/#features`, `/#ai`, `/#academy`, `/#robotics`) land flush under the
  sticky header via `scroll-padding-top: 6rem`.
- No CSS scroll-snap on the landing page. Proximity snapping was implemented and
  measured: on any section taller than the viewport (all of them below 1024px,
  three of seven at 1280×900) the browser pulled every small wheel step back to
  the section start, which makes the page unscrollable with a mouse. The
  full-height panels give the "one section per screen" rhythm without hijacking
  the wheel.

---

## 7. Iconography

Lucide, 16/20px, `stroke-width` 2 (2.5–3 for micro check marks). Icons are
decorative by default (`aria-hidden` via Lucide + labelled parents); icon-only
controls always carry an `aria-label`. The product mark is the only custom SVG.

---

## 8. Writing style

- Sentence case for headings, uppercase only for eyebrows.
- Short, declarative sentences; no exclamation marks.
- Honest language: "demo", "preview", "not connected yet" — never "revolutionary",
  "world-class" or invented numbers.
- Every claim in the UI is either true of this build or explicitly marked as
  planned.

---

## 9. Do / don't

| Do | Don't |
| --- | --- |
| Use `bg-card`, `text-muted-foreground`, `border-border` | Hardcode `#fff` / `slate-*` in product UI |
| Keep the blue for one action per screen | Use blue for decoration and actions alike |
| Pair status colour with a label | Rely on green/red alone |
| Cap prose at ~65 characters per line | Stretch text to the full 1280px container |
| Keep demo content labelled | Present sample courses as real offerings |
| Test at 360px with Russian copy | Assume English string lengths |
