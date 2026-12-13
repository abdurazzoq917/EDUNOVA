# EDUNOVA

> Learn smarter. Build your future.

EDUNOVA is an education ecosystem for students, teachers and schools: AI-assisted
learning, a course academy, a robotics lab and school management in one platform.

**Phase 1–2 (this repository state):** brand identity, design system, multilingual
marketing website with light/dark themes. The backend (FastAPI), database, real
authentication and the Telegram bot are **not implemented yet** — see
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
| Academy catalog page with client-side track filter (demo data) | Done |
| About, FAQ, Contact, Privacy, Terms pages | Done |
| Login/Register UI with honest "authentication not configured" state | UI only |
| SEO: metadata, hreflang alternates, sitemap, robots, Open Graph image, manifest | Done |
| FastAPI backend, Postgres/Supabase, real auth, Telegram bot | **Not started** |

## Stack

- **Next.js 15.5** (App Router, React 19, TypeScript strict)
- **Tailwind CSS 3.4** with CSS-variable design tokens, `tailwindcss-animate`
- **next-intl 4** — locale routing, ICU messages, no hardcoded UI strings
- **next-themes** — class-based light/dark/system themes, no flash on load
- **Radix UI primitives** + a small shadcn-style component kit
- **Lucide** icons, **Geist** Sans/Mono (self-hosted via the `geist` package)
- **react-hook-form + zod** for form validation

## Requirements

- Node.js **20.9+** (built and verified on Node 24/26)
- npm 10+

## Run locally

```bash
cd frontend
npm install
cp .env.example .env.local     # optional; defaults work for local dev
npm run dev
```

Open <http://localhost:3000> — the root redirects to your language (`/uz` by default,
or the last language you picked). Other scripts:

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
│   │   │   ├── layout.tsx       # <html>, fonts, providers, metadata
│   │   │   ├── [...rest]/       # catch-all → localized 404
│   │   │   └── not-found.tsx    # localized 404
│   │   ├── globals.css          # design tokens, base styles, utilities
│   │   ├── sitemap.ts robots.ts manifest.ts icon.svg apple-icon.png
│   ├── components/
│   │   ├── brand/               # lettermark + wordmark
│   │   ├── layout/              # header, mobile nav, footer, container
│   │   ├── marketing/           # landing page sections
│   │   ├── academy/             # course card, catalog explorer
│   │   ├── auth/                # auth shell + "not configured" notice
│   │   ├── shared/              # theme/locale switchers, section heading
│   │   ├── legal/               # legal document renderer
│   │   └── ui/                  # button, card, input, sheet, dropdown, …
│   ├── features/                # form logic (contact, auth)
│   ├── hooks/                   # use-locale-switch
│   ├── i18n/                    # routing, request config, navigation helpers
│   ├── lib/                     # utils, site config, demo academy data
│   ├── locales/                 # uz.json (default), ru.json, en.json
│   ├── public/                  # og.png, PNG app icons
│   └── middleware.ts            # next-intl locale negotiation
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

See [`frontend/.env.example`](frontend/.env.example). Everything has a safe local
default; **no secrets belong in this repository**. Supabase/backend values are
placeholders for later phases, and leaving them empty intentionally keeps
authentication disabled.

## Honest status

- **No fake data.** Courses and robotics projects are explicitly labelled *Demo*.
  There are no invented statistics, instructors, testimonials or reviews.
- **No fake auth.** Login and Register validate input, then explain that accounts
  are not enabled yet (Phase 3). No request is sent anywhere.
- **No dead buttons.** Every control either navigates, toggles state, or opens the
  user's mail client. There are no "coming soon" buttons pretending to work.
- **Contact** opens the visitor's email app via `mailto:`; nothing is stored
  server-side. The contact address is a documented placeholder.

## Roadmap

Phase 3 (auth + database) → Phase 4 (academy LMS) → Phase 5 (AI tutor) →
Phase 6 (FastAPI backend) → Phase 7 (Telegram bot) → Phase 8 (robotics lab &
teacher/school tools) → Phase 9 (hardening). Details in
[docs/roadmap.md](docs/roadmap.md).

## License

Proprietary — all rights reserved. © EDUNOVA.
"# EDUNOVA" 
