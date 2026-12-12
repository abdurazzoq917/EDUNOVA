# Roadmap

Each phase is shippable on its own. A phase is "done" only when its acceptance
criteria pass in a production build, in all three languages, on mobile and desktop.

Legend: ✅ done · 🚧 in progress · ⬜ not started

---

## Phase 1 — Brand & design system ✅

- Geometric "E" lettermark, lockup, favicon/app icons, OG card
- Colour tokens (light/dark), typography (Geist Sans/Mono), spacing, radii, shadows
- Component kit: button, card, badge, input, textarea, label, sheet, dropdown,
  separator, skeleton
- Theme engine (light / dark / system) with no flash on load
- `docs/design-system.md`

**Acceptance:** tokens drive every surface; AA contrast for body and UI text;
no hardcoded brand colours in components.

---

## Phase 2 — Public website ✅

- Responsive header (desktop nav + mobile drawer), footer, language selector
- Landing page: hero + product preview, 4 core features, AI experience
  (Tutor / Quiz / Study Plan / Explainer), Academy preview, Robotics Lab,
  How it works, final CTA
- Pages: About, Academy catalog (filter), FAQ, Contact, Privacy, Terms, 404
- Auth screens (UI only) with an honest "authentication not configured" state
- Full uz/ru/en translation (373 keys × 3), `/uz` `/ru` `/en` routes
- SEO: metadata, hreflang, sitemap, robots, manifest, Open Graph
- Accessibility: skip link, landmarks, keyboard tabs, labelled controls, focus rings
- Verified: no horizontal overflow at 360–1440px, no console errors

**Acceptance:** `npm run typecheck`, `npm run lint`, `npm run build` clean;
every route returns 200; no fake data or dead controls.

---

## Phase 3 — Authentication & accounts ⬜

**Deliverables**

- Supabase project + `profiles` table (id, role, locale, name, avatar, created_at)
- Email/password sign-in, sign-up, email verification, password reset
- Role selection on register (student / teacher); role gate for later workspaces
- Session middleware, protected route group `/(app)`, sign-out
- Account settings page (name, language, theme, password)
- Replace the honest "not configured" panel with real flows + error states

**Setup required (do not fake)**

1. Create a Supabase project; copy URL + anon key into `frontend/.env.local`:
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
2. Run the SQL migration (profiles + RLS policies) — to be added under
   `supabase/migrations/`.
3. Configure the SMTP sender in Supabase for verification emails.
4. Add `NEXT_PUBLIC_SUPABASE_URL` to the allowed redirect URLs.

**Acceptance:** a real account can be created, verified, signed in and out;
RLS prevents cross-user reads; no secrets in the client beyond the anon key.

---

## Phase 4 — Academy LMS ⬜

- Course / module / lesson schema, content blocks (text, code, video, quiz)
- Enrolment, progress tracking, resume where you left off
- Quizzes with scoring and attempt history
- Replaces the demo catalog in `lib/academy.ts` with API data
- Teacher authoring surface (draft → publish)

**Depends on:** Phase 3.

---

## Phase 5 — EDUNOVA AI ⬜

- AI Tutor chat scoped to the current lesson, with citations to course material
- Quiz generator from lesson content
- Study plan generator (weekly schedule from goals + availability)
- Code explainer for programming tracks
- Guardrails: age-appropriate content, rate limits, cost caps, "explain, don't
  answer homework" policy, visible AI disclaimer

**Setup required:** provider API key stored server-side only (never
`NEXT_PUBLIC_*`), usage quotas, moderation hook. Until keys are configured, the UI
keeps the static preview and labels it as a preview.

**Depends on:** Phase 4 (content to ground answers in).

---

## Phase 6 — FastAPI backend ⬜

- `backend/` service: FastAPI + Pydantic v2 + SQLAlchemy + Alembic
- Postgres (Supabase) as the single source of truth; OpenAPI docs at `/docs`
- Endpoints: auth bridge, users, courses, lessons, progress, quizzes, AI proxy
- Typed client in `frontend/lib/api/`, generated from OpenAPI
- Rate limiting, request IDs, structured logging

**Setup required:** `DATABASE_URL`, `JWT_SECRET`, `AI_PROVIDER_API_KEY`,
`TELEGRAM_BOT_TOKEN` in the backend environment only.

---

## Phase 7 — Telegram bot ⬜

- `/start`, `/language`, `/courses`, `/progress`, `/tutor`, `/help`
- Account linking via one-time code generated in the web app
- Daily reminder + weekly summary jobs
- Webhook deployment with secret token verification

**Depends on:** Phase 6.

---

## Phase 8 — Robotics lab & school tools ⬜

- Project guides with component lists, wiring diagrams, step checklists
- Teacher workspace: classes, assignments, grading, attendance
- School admin: staff, groups, reports
- Real project media replaces the two demo projects

---

## Phase 9 — Hardening ⬜

- Nonce-based Content-Security-Policy (currently deferred)
- Playwright end-to-end suite in CI (auth, enrolment, AI happy paths)
- Lighthouse budget: performance ≥ 95, accessibility 100 on public pages
- Error tracking, uptime checks, backup/restore runbook
- Localization QA pass with native reviewers (uz, ru)
- Legal review of privacy/terms, cookie policy for analytics (if added)

---

## Explicitly out of scope (MVP)

- Native iOS/Android apps (PWA install is supported instead)
- Payments / subscriptions
- Live video classes
- Social feed or messaging between students

---

## Quality gates (every phase)

1. `npm run typecheck`, `npm run lint`, `npm run build` — all clean.
2. No horizontal overflow at 360 / 390 / 430 / 768 / 1024 / 1280 / 1440px.
3. No untranslated strings; key parity across `uz.json`, `ru.json`, `en.json`.
4. No fake data, no dead links, no simulated success states.
5. Secrets only in server-side env; `.env.example` updated for every new variable.
