# EDUNOVA

> Learn smarter. Build your future.

EDUNOVA is an education ecosystem for students, teachers and schools: AI-assisted
learning, a course academy, a robotics lab and school management in one platform.

**Phase 1–3 (this repository state):** brand identity, design system, multilingual
website with light/dark themes, self-hosted authentication (accounts, roles,
sessions) and an admin-managed course platform with enrolment and lesson progress.
AI, the Telegram bot, schools and the tests engine are **not implemented yet** — see
[docs/roadmap.md](docs/roadmap.md).

---

## What is implemented

| Area | Status |
| --- | --- |
| Brand identity (geometric "E" lettermark, palette, typography scale) | Done |
| Design tokens + Tailwind theme (light/dark, HSL variables) | Done |
| Responsive navbar with mobile drawer, theme toggle, language selector | Done |
| Premium landing page (hero, product preview, features, AI experience, academy, robotics, how it works, CTA) | Done |
| Localized routes `/uz`, `/ru`, `/en` (Uzbek default) | Done |
| Academy catalog read from SQLite, client-side track filter | Done |
| About, FAQ, Contact, Privacy, Terms pages | Done |
| Registration, login, logout, sessions, roles (student / teacher / admin) | Done |
| Password hashing (scrypt), rate limiting, server-side validation | Done |
| Student dashboard: enrolled courses, lesson completion, progress | Done |
| Teacher dashboard: read-only overview of published courses | Done |
| Admin-only course CRUD, lessons, publish/unpublish, user list | Done |
| Email verification, password reset | Blocked — no SMTP provider configured |
| AI tutor, Telegram bot, school module, tests engine, robotics lab | **Not started** |
| SEO: metadata, hreflang alternates, sitemap, robots, Open Graph image, manifest | Done |

## Stack

- **Next.js 15.5** (App Router, React 19, TypeScript strict)
- **Tailwind CSS 3.4** with CSS-variable design tokens, `tailwindcss-animate`
- **next-intl 4** — locale routing, ICU messages, no hardcoded UI strings
- **next-themes** — class-based light/dark/system themes, no flash on load
- **Radix UI primitives** + a small shadcn-style component kit
- **Lucide** icons, **Geist** Sans/Mono (self-hosted via the `geist` package)
- **react-hook-form + zod** for form validation
- **`node:sqlite`** for the self-hosted data layer (no external database needed)

## Requirements

- Node.js **23.4+** (built and verified on Node 26; `node:sqlite` is stable there)
- npm 10+

## Run locally

```bash
cd frontend
npm install
cp .env.example .env.local     # then set ADMIN_EMAIL / ADMIN_PASSWORD
npm run dev
```

Open <http://localhost:3000> — the root redirects to your language (`/uz` by default,
or the last language you picked). The first administrator account is created from
`ADMIN_EMAIL` / `ADMIN_PASSWORD` on the first request, so admin-only course
management works immediately. Other scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint (next/core-web-vitals)
npm run build       # production build
npm run start       # serve the production build
```

## Project structure

```
EDUNOVA/
├── frontend/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── (site)/          # public marketing + content pages
│   │   │   ├── (auth)/          # login / register
│   │   │   ├── (app)/           # dashboard, admin (session-protected)
│   │   │   ├── layout.tsx       # <html>, fonts, providers, metadata
│   │   │   ├── [...rest]/       # catch-all → localized 404
│   │   │   └── not-found.tsx    # localized 404
│   │   ├── globals.css          # design tokens, base styles, utilities
│   │   ├── sitemap.ts robots.ts manifest.ts icon.svg apple-icon.png
│   ├── actions/                 # server actions (auth, courses, learning)
│   ├── components/
│   │   ├── brand/               # lettermark + wordmark
│   │   ├── layout/              # header, mobile nav, footer, container
│   │   ├── marketing/           # landing page sections
│   │   ├── academy/             # course card, catalog explorer
│   │   ├── admin/               # admin course forms, tables, lessons
│   │   ├── app/                 # dashboard shell, stat cards
│   │   ├── auth/                # auth shell, password field, form error
│   │   ├── shared/              # theme/locale switchers, section heading
│   │   ├── legal/               # legal document renderer
│   │   └── ui/                  # button, card, input, sheet, dropdown, …
│   ├── features/                # form logic (contact, auth)
│   ├── hooks/                   # use-locale-switch
│   ├── i18n/                    # routing, request config, navigation helpers
│   ├── lib/                     # db, auth, courses, password, rate limit, utils
│   ├── locales/                 # uz.json (default), ru.json, en.json
│   ├── public/                  # og.png, PNG app icons
│   └── middleware.ts            # locale negotiation + cookie auth gate
└── docs/
    ├── architecture.md
    ├── design-system.md
    └── roadmap.md
```

## Internationalization

- Every user-facing string lives in `frontend/locales/*.json` — no hardcoded copy
  in components.
- Uzbek is the product default; Russian and English are complete translations with
  an identical key structure (validated in CI-ready checks).
- Routes are prefixed (`/uz/academy`). The chosen language is stored in the
  `NEXT_LOCALE` cookie, so returning visitors keep their language.
- `hreflang` alternates are emitted for every page.

## Theming

Light/dark/system via `next-themes` with an inline pre-hydration script, so there is
no flash. Tokens are HSL CSS variables in `app/globals.css`; the brand blue is
`#2563EB` (light) and `#3B82F6` (dark accent). The preference is stored under
`edunova-theme`.

## Environment variables

See [`frontend/.env.example`](frontend/.env.example). **No secrets belong in this
repository** — `.env.local` and the SQLite files under `.data/` are gitignored.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap, cookie `Secure` flag |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact page inbox |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Seeded administrator account (server-only) |
| `ADMIN_NAME` | Display name for the seeded administrator |
| `DATABASE_PATH` | SQLite file (default `.data/edunova.db`) |

The administrator password is **never** hardcoded in the client bundle or the
repository. It is hashed with scrypt and stored in the database when the admin is
first seeded.

## Authentication & data

- Self-hosted in Next.js: server actions + `node:sqlite`. No Supabase or external
  auth provider is used.
- Passwords: scrypt (N=16384, r=8, p=1, per-hash salt) with `timingSafeEqual`.
- Sessions: random 32-byte id in an httpOnly `edunova_session` cookie
  (`SameSite=Lax`, `Secure` on https), validated against the database on every
  protected request.
- Middleware redirects unauthenticated visitors away from `/dashboard` and
  `/admin`; the protected layout repeats the database check and enforces the
  admin role.
- Registration can only create `student` or `teacher` accounts. Course and lesson
  management is admin-only, enforced in the server actions.
- Email verification and password reset are **not wired**: there is no SMTP
  provider. New accounts are stored as unverified and the UI says so honestly.

> **Deployment caveat:** the SQLite file lives on local disk. Serverless hosts such
> as Vercel have an ephemeral filesystem, so the database is not durable there.
> Deploy on a VPS/container with a mounted volume, or move the query layer to
> PostgreSQL/Turso first.

## Honest status

- **No fake data.** Courses are labelled *Demo* when they come from the starter
  seed; there are no invented statistics, instructors, testimonials or reviews.
- **No fake auth.** Login, registration, sessions and roles are real and backed by
  the database. Unverified email is surfaced, not hidden.
- **No fake AI.** The AI experience on the landing page is explicitly a preview;
  no model is called.
- **No dead buttons.** Every control navigates, toggles state, or performs a real
  server action.
- **Contact** opens the visitor's email app via `mailto:`; nothing is stored
  server-side. The contact address is a documented placeholder.

## Roadmap

Phase 4 (email verification & password reset) → Phase 5 (tests & assignments) →
Phase 6 (AI tutor) → Phase 7 (FastAPI backend + PostgreSQL) → Phase 8 (Telegram
bot) → Phase 9 (school tools & robotics lab) → Phase 10 (hardening). Details in
[docs/roadmap.md](docs/roadmap.md).

## License

Proprietary — all rights reserved. © EDUNOVA.
"# EDUNOVA" 
