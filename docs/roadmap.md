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
- Auth screens (UI) — later connected to real actions in Phase 3
- Full uz/ru/en translation (484 keys × 3), `/uz` `/ru` `/en` routes
- SEO: metadata, hreflang, sitemap, robots, manifest, Open Graph
- Accessibility: skip link, landmarks, keyboard tabs, labelled controls, focus rings
- Verified: no horizontal overflow at 360–1440px, no console errors

**Acceptance:** `npm run typecheck`, `npm run lint`, `npm run build` clean;
every route returns 200; no fake data or dead controls.

---

## Phase 3 — Authentication & accounts ✅ (self-hosted)

Delivered:

- SQLite schema (`users`, `sessions`) via `node:sqlite`; deterministic env-based
  admin seed; 8 demo courses + 48 lessons seeded on first run
- Email/password registration (student / teacher), login, logout
- scrypt password hashing, httpOnly DB-backed sessions, constant-time comparison
- Server-side validation, localized errors, in-memory rate limiting
- Role-aware protected route group `/(app)` with middleware + layout checks
- Auth pages wired to real server actions, `next=` redirect handling
- Student, teacher and admin dashboard surfaces

**Still blocked:** email verification and password reset. There is no SMTP provider
configured, so accounts are stored as unverified and the UI states this honestly.
Adding a provider (Resend/SES/Postmark) unblocks both without schema changes.

---

## Phase 4 — Academy LMS (core) ✅

Delivered:

- `courses`, `lessons`, `enrollments`, `lesson_progress` tables
- Public catalog and course pages read from the database; demo courses labelled
- Admin-only course CRUD (create, edit, publish/unpublish, delete) and lesson
  management, with the admin role enforced in server actions
- Enrolment, lesson completion toggles, per-course progress on the course page and
  the student dashboard
- Teacher dashboard: read-only statistics for published courses

Not yet: modules, content blocks (video/code/quiz), quizzes and attempt history,
assignments/grading, media uploads, teacher authoring.

---

## Phase 5 — Email & account lifecycle ⬜

- SMTP/transactional provider (server-side key only)
- Email verification tokens + resend flow
- Password reset tokens with expiry and single use
- Account settings (name, language, password change)
- Session management page (sign out other devices)

**Setup required:** a transactional email provider. Until then, no verification or
reset emails are sent — the UI says so.

---

## Phase 6 — Tests, assignments & school tools ⬜

- Question bank + quiz engine with scoring and attempt history
- Assignments, submissions, teacher grading
- Classes/groups, attendance, school admin reports
- Student/teacher notifications

---

## Phase 7 — EDUNOVA AI ⬜

- AI Tutor chat scoped to the current lesson, with citations to course material
- Quiz generator from lesson content
- Study plan generator (weekly schedule from goals + availability)
- Code explainer for programming tracks
- Guardrails: age-appropriate content, rate limits, cost caps, "explain, don't
  answer homework" policy, visible AI disclaimer

**Setup required:** provider API key stored server-side only (never
`NEXT_PUBLIC_*`), usage quotas, moderation hook. Until keys are configured, the UI
keeps the static preview and labels it as a preview.

**Depends on:** Phase 4 content to ground answers in.

---

## Phase 8 — FastAPI backend & PostgreSQL ⬜

- `backend/` service: FastAPI + Pydantic v2 + SQLAlchemy + Alembic
- PostgreSQL (or Turso) as the durable source of truth; OpenAPI docs at `/docs`
- Endpoints: auth bridge, users, courses, lessons, progress, quizzes, AI proxy
- Typed client in `frontend/lib/api/`, generated from OpenAPI
- Rate limiting, request IDs, structured logging

**Why:** the current SQLite file is not durable on serverless hosts. This phase is
also the prerequisite for horizontal scaling.

**Setup required:** `DATABASE_URL`, `JWT_SECRET`, `AI_PROVIDER_API_KEY`,
`TELEGRAM_BOT_TOKEN` in the backend environment only.

---

## Phase 9 — Telegram bot ⬜

- `/start`, `/language`, `/courses`, `/progress`, `/tutor`, `/help`
- Account linking via one-time code generated in the web app
- Daily reminder + weekly summary jobs
- Webhook deployment with secret token verification

**Depends on:** Phase 8.

---

## Phase 10 — Robotics lab ⬜

- Project guides with component lists, wiring diagrams, step checklists
- Real project media replaces the two demo projects

---

## Phase 11 — Hardening ⬜

- Nonce-based Content-Security-Policy
- Playwright end-to-end suite in CI (auth, admin CRUD, enrolment)
- Durable rate limiting / shared session store for multi-instance deployments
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
5. Secrets only in server-side env; `.env.example` updated for every new variable;
   `.env.local` and `.data/` stay out of version control.
6. Auth, admin CRUD and enrolment flows exercised in a production build with a
   headless browser before a phase is marked done.
