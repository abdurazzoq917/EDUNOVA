import { mkdirSync } from "node:fs";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import en from "@/locales/en.json";
import ru from "@/locales/ru.json";
import uz from "@/locales/uz.json";
import { hashPassword } from "@/lib/password";
import type { CourseCategory, CourseLevel } from "@/lib/academy";

/**
 * SQLite is the storage engine for the self-hosted build.
 *
 * The schema below is written as plain portable SQL so a later move to
 * PostgreSQL (or Supabase) is a query-layer change, not a rewrite. All access
 * goes through `lib/courses.ts` and `lib/auth.ts`; no page talks to SQLite
 * directly.
 *
 * Set `DATABASE_PATH` to relocate the file. On serverless platforms the file
 * system is ephemeral — see docs/architecture.md before deploying there.
 */

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'admin')),
  locale TEXT NOT NULL DEFAULT 'uz',
  email_verified INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS courses (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title_uz TEXT NOT NULL,
  title_ru TEXT,
  title_en TEXT,
  summary_uz TEXT NOT NULL,
  summary_ru TEXT,
  summary_en TEXT,
  description_uz TEXT,
  description_ru TEXT,
  description_en TEXT,
  category TEXT NOT NULL CHECK (category IN ('programming', 'web', 'ai', 'robotics', 'languages', 'math', 'electronics')),
  level TEXT NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  hours INTEGER NOT NULL DEFAULT 0 CHECK (hours >= 0),
  is_published INTEGER NOT NULL DEFAULT 0 CHECK (is_published IN (0, 1)),
  is_demo INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0, 1)),
  author_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_courses_published ON courses(is_published);
CREATE INDEX IF NOT EXISTS idx_courses_category ON courses(category);
CREATE INDEX IF NOT EXISTS idx_courses_author ON courses(author_id);

CREATE TABLE IF NOT EXISTS lessons (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  title_uz TEXT NOT NULL,
  title_ru TEXT,
  title_en TEXT,
  duration_min INTEGER NOT NULL DEFAULT 0 CHECK (duration_min >= 0),
  created_at TEXT NOT NULL,
  UNIQUE (course_id, position)
);
CREATE INDEX IF NOT EXISTS idx_lessons_course ON lessons(course_id);

CREATE TABLE IF NOT EXISTS enrollments (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  UNIQUE (user_id, course_id)
);
CREATE INDEX IF NOT EXISTS idx_enrollments_user ON enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_course ON enrollments(course_id);

CREATE TABLE IF NOT EXISTS lesson_completions (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed_at TEXT NOT NULL,
  PRIMARY KEY (user_id, lesson_id)
);
`;

type GlobalWithDb = typeof globalThis & {
  __edunovaDb?: DatabaseSync;
  __edunovaSeed?: Promise<void>;
};

function databaseFile(): string {
  const configured = process.env.DATABASE_PATH?.trim();
  if (configured) return configured;
  return path.join(process.cwd(), ".data", "edunova.db");
}

export function getDb(): DatabaseSync {
  const store = globalThis as GlobalWithDb;
  if (store.__edunovaDb) return store.__edunovaDb;

  const file = databaseFile();
  if (file !== ":memory:") {
    mkdirSync(path.dirname(file), { recursive: true });
  }

  const db = new DatabaseSync(file);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(SCHEMA);
  store.__edunovaDb = db;
  return db;
}

/** Demo catalogue metadata. Copy lives in the locale files (single source). */
const DEMO_COURSES: Array<{
  slug: string;
  category: CourseCategory;
  level: CourseLevel;
  hours: number;
}> = [
  { slug: "python-basics", category: "programming", level: "beginner", hours: 12 },
  { slug: "web-foundations", category: "web", level: "beginner", hours: 9 },
  { slug: "ai-foundations", category: "ai", level: "intermediate", hours: 10 },
  { slug: "arduino-starter", category: "robotics", level: "beginner", hours: 8 },
  { slug: "english-communication", category: "languages", level: "intermediate", hours: 10 },
  { slug: "math-logic", category: "math", level: "intermediate", hours: 11 },
  { slug: "javascript-path", category: "programming", level: "intermediate", hours: 12 },
  { slug: "electronics-lab", category: "electronics", level: "beginner", hours: 7 },
];

const DEMO_LESSONS = [
  { uz: "Kirish va maqsadlar", ru: "Введение и цели", en: "Introduction and goals", minutes: 25 },
  { uz: "Asosiy tushunchalar", ru: "Ключевые понятия", en: "Core concepts", minutes: 35 },
  { uz: "Amaliy mashq", ru: "Практическое задание", en: "Hands-on practice", minutes: 40 },
  { uz: "Mini-loyiha", ru: "Мини-проект", en: "Mini project", minutes: 45 },
  { uz: "Xatolar bilan ishlash", ru: "Работа с ошибками", en: "Working with errors", minutes: 30 },
  { uz: "Yakuniy tekshiruv", ru: "Итоговая проверка", en: "Final check", minutes: 20 },
] as const;

type CourseCopy = { title: string; summary: string };

function demoCopy(locale: "uz" | "ru" | "en", slug: string): CourseCopy {
  const bundle = locale === "uz" ? uz : locale === "ru" ? ru : en;
  const courses = bundle.academy.courses as Record<string, CourseCopy | undefined>;
  return courses[slug] ?? { title: slug, summary: "" };
}

async function runSeed(): Promise<void> {
  const db = getDb();
  const now = new Date().toISOString();

  // Housekeeping: drop expired sessions whenever the process touches the DB.
  db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(now);

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const hasAdmin = db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get();

  if (!hasAdmin && adminEmail && adminPassword && adminPassword.length >= 8) {
    const passwordHash = await hashPassword(adminPassword);
    db.prepare(
      `INSERT OR IGNORE INTO users (id, email, password_hash, name, role, locale, email_verified, created_at)
       VALUES (?, ?, ?, ?, 'admin', 'uz', 1, ?)`,
    ).run(
      randomUUID(),
      adminEmail,
      passwordHash,
      process.env.ADMIN_NAME?.trim() || "EDUNOVA Admin",
      now,
    );
  }

  const courseCount = db.prepare("SELECT COUNT(*) AS count FROM courses").get() as {
    count: number;
  };
  if (Number(courseCount.count) > 0) return;

  const author = db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get() as
    | { id: string }
    | undefined;

  const insertCourse = db.prepare(
    `INSERT OR IGNORE INTO courses (
       id, slug, title_uz, title_ru, title_en, summary_uz, summary_ru, summary_en,
       description_uz, description_ru, description_en, category, level, hours,
       is_published, is_demo, author_id, created_at, updated_at
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, NULL, NULL, ?, ?, ?, 1, 1, ?, ?, ?)`,
  );

  const insertLesson = db.prepare(
    `INSERT OR IGNORE INTO lessons (id, course_id, position, title_uz, title_ru, title_en, duration_min, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  );

  db.exec("BEGIN");
  try {
    for (const course of DEMO_COURSES) {
      // Deterministic ids keep the seed idempotent even if two build workers
      // pass the emptiness check at the same time.
      const courseId = `demo-${course.slug}`;
      const copyUz = demoCopy("uz", course.slug);
      const copyRu = demoCopy("ru", course.slug);
      const copyEn = demoCopy("en", course.slug);

      insertCourse.run(
        courseId,
        course.slug,
        copyUz.title,
        copyRu.title,
        copyEn.title,
        copyUz.summary,
        copyRu.summary,
        copyEn.summary,
        course.category,
        course.level,
        course.hours,
        author?.id ?? null,
        now,
        now,
      );

      DEMO_LESSONS.forEach((lesson, index) => {
        insertLesson.run(
          `demo-${course.slug}-${index + 1}`,
          courseId,
          index + 1,
          lesson.uz,
          lesson.ru,
          lesson.en,
          lesson.minutes,
          now,
        );
      });
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

/**
 * Idempotent, lazy seed. Safe to call on every request: the promise is cached
 * per process and the SQL uses `INSERT OR IGNORE` / emptiness checks.
 */
export function ensureSeeded(): Promise<void> {
  const store = globalThis as GlobalWithDb;
  if (!store.__edunovaSeed) {
    store.__edunovaSeed = runSeed().catch((error) => {
      store.__edunovaSeed = undefined;
      throw error;
    });
  }
  return store.__edunovaSeed;
}
