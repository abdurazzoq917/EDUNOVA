# Architecture

## 1. System overview (target system)

```
                         ┌──────────────────────────────┐
  Browser / PWA  ───────▶ │  Next.js 15 frontend (web)   │
                         │  App Router · RSC · i18n     │
                         └───────────────┬──────────────┘
                                         │ HTTPS / JWT
                         ┌───────────────▼──────────────┐
   Telegram bot  ───────▶ │  FastAPI backend (API)       │
   (webhooks)            │  auth · courses · AI · tests │
                         └───────┬─────────────┬────────┘
                                 │             │
                        ┌────────▼───────┐ ┌───▼──────────────┐
                        │ Supabase /     │ │ Object storage   │
                        │ Postgres + RLS │ │ (media, uploads) │
                        └────────────────┘ └──────────────────┘
```

**Current state (Phase 1–3):** the Next.js app is the whole product. Public pages
are statically rendered at build time; academy, dashboard and admin read from a
local SQLite database through server components and server actions. Authentication
is self-hosted (scrypt + database-backed sessions), and course/lesson management is
admin-only. The target diagram above shows how the remaining phases attach without
changing the URL structure.

## 2. Frontend rendering model

- **Static public routes.** Marketing and content pages are pre-rendered at build
  time via `generateStaticParams()` for `uz`, `ru`, `en`. The home page revalidates
  every 60 s so newly published courses can appear in previews.
- **Dynamic data routes.** Academy catalog, course pages, dashboard and admin are
  rendered per request because they read the database, the session and enrolment
  state. `next build` output marks them `ƒ (Dynamic)`.
- **Server Components** render layout, navigation chrome, marketing sections and
  page content. They call `setRequestLocale()` so next-intl can use the locale
  without dynamic hooks.
- **Client islands** are limited to interactive pieces:
  - `SiteHeader` (scroll state, mobile drawer)
  - `MobileNav` (Radix Dialog sheet)
  - `ThemeToggle`, `ThemeSegmented`, `LocaleSwitcher` (dropdowns)
  - `AiExperience` (tab state)
  - `AcademyExplorer` (category filter)
  - `ContactForm`, `LoginForm`, `RegisterForm` (react-hook-form + `useActionState`)
  - admin course/lesson forms and delete confirmations
- **Providers** live in `app/[locale]/layout.tsx` (`ThemeProvider` →
  `NextIntlClientProvider`). The `<html lang>` attribute follows the route locale.

## 3. Routing & internationalization

| Concern | Implementation |
| --- | --- |
| Locale list | `i18n/routing.ts` — `uz` (default), `ru`, `en` |
| URL shape | `localePrefix: "always"` → `/uz/...`, `/ru/...`, `/en/...` |
| Detection | `next-intl` middleware + `NEXT_LOCALE` cookie + `Accept-Language` |
| Navigation | `i18n/navigation.ts` exports locale-aware `Link`, `useRouter`, `usePathname` |
| Messages | `locales/{uz,ru,en}.json`, loaded by `i18n/request.ts` |
| Switching | `hooks/use-locale-switch.ts` keeps the current path and query string |
| SEO | `alternates.languages` per page + `sitemap.ts` alternates |

All three locale files share an identical key tree (484 keys at last check).
`t.raw()` is used for arrays/objects (feature bullet lists, AI panel data, FAQ
entries, legal sections) so no UI string is hardcoded in a component.

### Why a route group split

```
app/[locale]/(site)/...   → header + footer chrome (Home, About, Academy, FAQ, …)
app/[locale]/(auth)/...   → standalone auth shell (no marketing footer)
app/[locale]/(app)/...    → authenticated dashboard + admin (app shell, sign-out)
```

Route groups let each surface own its chrome without affecting URLs.

### Auth gate

`middleware.ts` wraps the next-intl middleware. For paths whose first segment after
the locale is `dashboard` or `admin`, it checks for the `edunova_session` cookie and
redirects to `/[locale]/login?next=…` when it is missing. Middleware runs on the
Edge runtime and cannot open SQLite, so it performs a presence check only. The real
session lookup (and the admin-role check) happens in `lib/auth.ts` inside the
protected layout, so a forged cookie still cannot open a dashboard.

### Not-found handling

Unknown paths under a locale are caught by `app/[locale]/[...rest]/page.tsx`,
which calls `notFound()`. That renders the translated `app/[locale]/not-found.tsx`
inside the locale layout, so a 404 keeps the header, footer, theme and language —
instead of Next.js's unstyled built-in page (which has no locale and no `lang`
attribute). The response still carries HTTP **404** and `noindex`.

```tsx
// app/[locale]/[...rest]/page.tsx
export default function CatchAllPage(): never {
  notFound();
}
```

Because a 404 is inherently dynamic, Next streams it: the first paint may be an
empty document for a few milliseconds before the 404 UI hydrates. The status code,
title and `noindex` meta are correct from the first byte. With JavaScript disabled
the body stays empty — acceptable here, since the whole App Router site is a JS
application and 404s are excluded from indexing.

Static assets (`/_next`, files with extensions) bypass the middleware and the
catch-all, so missing assets still return a plain 404 rather than a page.

## 4. Component layers

```
components/ui/          primitives only (Button, Card, Input, Sheet, Dropdown, …)
components/brand/       lettermark + wordmark
components/layout/      Container, SiteHeader, MobileNav, SiteFooter
components/marketing/   landing sections (Hero, Features, AI, Academy, Robotics, …)
components/academy/     CourseCard, AcademyExplorer
components/admin/       course form, course table, lesson manager
components/app/         dashboard shell, stat cards
components/auth/        AuthShell, PasswordField, FormError
components/legal/       LegalDocument
components/shared/      SectionHeading, PageHeader, theme & locale switchers
features/               form behaviour that needs state/validation
hooks/                  reusable client hooks
lib/                    db, auth, courses, password, rate-limit, form, utils
actions/                server actions (auth, courses, learning)
```

Rule of thumb: `ui/` knows nothing about the product; `marketing/` composes `ui/`
and translations; `features/` owns form state and validation.

## 5. Styling architecture

- Tailwind with CSS variables in `app/globals.css` (`:root` + `.dark`).
- Semantic tokens (`background`, `foreground`, `card`, `muted`, `primary`,
  `success`, `border`, `ring`) instead of raw colours, so themes swap by class.
- Radii derive from a single `--radius` (12px base) — cards are 12–16px, buttons 8px.
- Spacing follows the 8px scale (`p-2`, `p-4`, `p-6`, `gap-2/4/6`).
- Two custom utilities handle repeated decoration: `bg-grid` / `bg-grid-dark`
  (blueprint backgrounds) and `mask-radial-fade` (fading grid in heroes).
- Motion is opt-out: `prefers-reduced-motion` collapses all animation durations.

## 6. Forms & validation

- `react-hook-form` + `zod` via `@hookform/resolvers/zod` for the contact form.
- Auth and admin forms use React 19 `useActionState` against server actions, with
  the same validation rules enforced again on the server.
- Schemas are created with `useMemo` so validation messages come from the active
  locale (translated inside the schema).
- Every error is returned as a localized code and rendered next to the field or in
  a `role="alert"` summary.
- Contact submission composes a `mailto:` URL — deliberate, transparent, and
  documented in the UI ("nothing is stored on our servers").
- Auth actions reject invalid credentials generically, rate-limit repeated attempts,
  and never reveal whether an email exists on login.

## 7. Security posture

- `next.config.ts` sets `X-Content-Type-Options`, `X-Frame-Options: DENY`,
  `Referrer-Policy`, and a restrictive `Permissions-Policy` on all routes.
- `poweredByHeader: false`, `reactStrictMode: true`.
- Passwords hashed with scrypt; sessions are random 32-byte ids stored httpOnly and
  checked server-side on every protected request.
- Registration cannot self-assign the `admin` role; course mutations re-check the
  admin role in the action.
- In-memory rate limiting for login/register (per-process; documented limitation
  for multi-instance deployments).
- No third-party scripts, no analytics, no external font fetches (fonts are
  self-hosted through the `geist` package) — nothing to leak to third parties.
- Secrets are never committed; `.env.example` documents variables only. The
  administrator password is seeded from the environment, never bundled.
- A strict Content-Security-Policy is deferred to a later hardening phase because
  `next dev` requires inline/eval allowances; it will be added with a nonce-based
  setup.

## 8. Data layer

- SQLite via the built-in `node:sqlite` module — no native dependency, no external
  database for local development.
- File: `frontend/.data/edunova.db` (`DATABASE_PATH` override). Gitignored, along
  with `-wal` / `-shm` files.
- Schema: `users`, `sessions`, `courses`, `lessons`, `enrollments`,
  `lesson_progress` (WAL mode, foreign keys on).
- Seeding is idempotent: the administrator is created from `ADMIN_*` env vars, and
  the starter catalog is inserted with deterministic ids only when no courses exist.
- Query layer: `lib/courses.ts` for reads, server actions for writes. Every write
  validates input again and checks the caller's role.
- **Deployment limitation:** a serverless host (Vercel/Netlify) has an ephemeral
  filesystem, so the SQLite file is not durable there. Use a VPS/container with a
  volume, or migrate the query layer to PostgreSQL/Turso before production.

## 9. SEO & metadata

- Per-locale `title`/`description` from the `meta` namespace, `metadataBase` from
  `NEXT_PUBLIC_SITE_URL`.
- `hreflang` alternates + `x-default` → `/uz`.
- `sitemap.ts` emits all locale × route combinations with language alternates.
- `robots.ts` disallows private areas (`/admin`, `/dashboard`, `/teacher`,
  `/school`, `/api`); public routes remain indexable.
- `manifest.ts` + PNG/SVG icons enable optional PWA installability.
- Open Graph/Twitter image: static `public/og.png` (1200×630).
- FAQ page emits `FAQPage` JSON-LD.
- Auth and legal pages are `noindex`; legal pages remain `follow`.

## 10. Accessibility

- Single `<h1>` per page, ordered heading levels, landmark elements
  (`header`, `nav`, `main`, `footer`).
- "Skip to content" link is the first focusable element on content pages.
- All icon-only buttons have `aria-label`; menus expose `aria-expanded`,
  `aria-haspopup`; tabs use `role="tablist"` + arrow-key navigation.
- Form errors are announced next to fields; results counts use `aria-live`.
- Visible `:focus-visible` ring globally (2px, offset, ring token).
- Colour contrast targets WCAG AA for body text in both themes.

## 11. Performance

- ~104 kB shared First Load JS; no client-side data fetching for public pages.
- Fonts self-hosted and subset by `next/font` (Geist Sans/Mono).
- Sections are plain markup + CSS; the only heavy client components are forms and
  Radix dropdown/dialog primitives.
- Images: no raster hero images; textures are CSS gradients/grids.

## 12. Decision log

| Decision | Rationale |
| --- | --- |
| Monorepo folder `frontend/` from day one | FastAPI service and bot arrive as siblings without a disruptive move |
| Uzbek as default locale | Primary market; RU/EN fully supported |
| `localePrefix: "always"` | Unambiguous URLs, clean hreflang, no root ambiguity |
| Static marketing routes, dynamic app routes | Fast, SEO-friendly public pages; database/session-aware pages render per request |
| SQLite (`node:sqlite`) instead of Supabase for Phase 3 | Removes an external dependency for local development; the query layer is isolated so PostgreSQL can replace it |
| Admin seeded from env, not hardcoded | Keeps the requested admin login out of the bundle and repository |
| Middleware checks cookie presence, layout checks the database | Edge middleware cannot open SQLite; the layout performs the authoritative check |
| Admin-only course authoring | Matches the product requirement; teacher dashboards stay read-only and say so |
| Demo courses seeded with deterministic ids | Idempotent seeding; demo content stays labelled and separable from admin content |
| `mailto:` contact | Zero infrastructure, no silent data collection, no fake form endpoint |
| Catch-all 404 inside the locale segment | Keeps 404 branded and translated; the built-in page has no locale context |
| No explicit `robots` in the root metadata | Lets Next.js inject `noindex` on 404 responses automatically |
| Full-viewport landing sections, no CSS scroll-snap | Each section is its own screen (`min-height: 100svh`, content centred), but native snapping traps the mouse wheel whenever a section is taller than the viewport — measured at 390px and 1280px, where wheel steps stopped at the section start. Anchor navigation (`scroll-padding-top: 6rem`) and `scroll-behavior: smooth` give the section-to-section jumps without taking scrolling away from the user |
