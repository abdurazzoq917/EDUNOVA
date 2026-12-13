"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { getSessionUser, type SessionUser } from "@/lib/auth";
import { courseCategories, courseLevels, type CourseCategory, type CourseLevel } from "@/lib/academy";
import { ensureSeeded, getDb } from "@/lib/db";
import { formString, type FormState } from "@/lib/form";
import { slugify } from "@/lib/slug";

interface CourseInput {
  titleUz: string;
  titleRu: string;
  titleEn: string;
  summaryUz: string;
  summaryRu: string;
  summaryEn: string;
  descriptionUz: string;
  descriptionRu: string;
  descriptionEn: string;
  category: string;
  level: string;
  hours: number;
  published: boolean;
}

function readCourseInput(formData: FormData): CourseInput {
  return {
    titleUz: formString(formData, "titleUz"),
    titleRu: formString(formData, "titleRu"),
    titleEn: formString(formData, "titleEn"),
    summaryUz: formString(formData, "summaryUz"),
    summaryRu: formString(formData, "summaryRu"),
    summaryEn: formString(formData, "summaryEn"),
    descriptionUz: formString(formData, "descriptionUz"),
    descriptionRu: formString(formData, "descriptionRu"),
    descriptionEn: formString(formData, "descriptionEn"),
    category: formString(formData, "category"),
    level: formString(formData, "level"),
    hours: Number.parseInt(formString(formData, "hours") || "0", 10),
    published: formData.get("published") === "on",
  };
}

type Translate = (key: string, values?: Record<string, string | number | Date>) => string;

function validateCourseInput(input: CourseInput, t: Translate): Record<string, string> {
  const errors: Record<string, string> = {};

  if (input.titleUz.length < 3 || input.titleUz.length > 120) {
    errors.titleUz = t("form.errors.title");
  }
  if (input.summaryUz.length < 5 || input.summaryUz.length > 400) {
    errors.summaryUz = t("form.errors.summary");
  }
  if (!(courseCategories as readonly string[]).includes(input.category)) {
    errors.category = t("form.errors.category");
  }
  if (!(courseLevels as readonly string[]).includes(input.level)) {
    errors.level = t("form.errors.level");
  }
  if (!Number.isFinite(input.hours) || input.hours < 0 || input.hours > 1000) {
    errors.hours = t("form.errors.hours");
  }
  if (input.descriptionUz.length > 4000) errors.descriptionUz = t("form.errors.description");

  return errors;
}

async function requireAdmin(): Promise<SessionUser | null> {
  const user = await getSessionUser();
  return user?.role === "admin" ? user : null;
}

function valuesEcho(input: CourseInput): Record<string, string> {
  return {
    titleUz: input.titleUz,
    titleRu: input.titleRu,
    titleEn: input.titleEn,
    summaryUz: input.summaryUz,
    summaryRu: input.summaryRu,
    summaryEn: input.summaryEn,
    descriptionUz: input.descriptionUz,
    descriptionRu: input.descriptionRu,
    descriptionEn: input.descriptionEn,
    category: input.category,
    level: input.level,
    hours: String(input.hours),
  };
}

function uniqueSlug(base: string): string {
  const db = getDb();
  const root = base || "kurs";
  let candidate = root;
  let suffix = 2;

  while (db.prepare("SELECT 1 AS ok FROM courses WHERE slug = ?").get(candidate)) {
    candidate = `${root}-${suffix}`;
    suffix += 1;
  }
  return candidate;
}

export async function createCourseAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "admin" });
  const admin = await requireAdmin();
  if (!admin) return { status: "error", message: t("errors.forbidden") };

  const input = readCourseInput(formData);
  const fieldErrors = validateCourseInput(input, t);
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, values: valuesEcho(input) };
  }

  await ensureSeeded();
  const db = getDb();
  const now = new Date().toISOString();
  const id = randomUUID();

  db.prepare(
    `INSERT INTO courses (
       id, slug, title_uz, title_ru, title_en, summary_uz, summary_ru, summary_en,
       description_uz, description_ru, description_en, category, level, hours,
       is_published, is_demo, author_id, created_at, updated_at
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)`,
  ).run(
    id,
    uniqueSlug(slugify(input.titleUz)),
    input.titleUz,
    input.titleRu || null,
    input.titleEn || null,
    input.summaryUz,
    input.summaryRu || null,
    input.summaryEn || null,
    input.descriptionUz || null,
    input.descriptionRu || null,
    input.descriptionEn || null,
    input.category as CourseCategory,
    input.level as CourseLevel,
    input.hours,
    input.published ? 1 : 0,
    admin.id,
    now,
    now,
  );

  redirect(`/${locale}/admin/courses/${id}`);
}

export async function updateCourseAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "admin" });
  const admin = await requireAdmin();
  if (!admin) return { status: "error", message: t("errors.forbidden") };

  const id = formString(formData, "id");
  const input = readCourseInput(formData);
  const fieldErrors = validateCourseInput(input, t);
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, values: valuesEcho(input) };
  }

  await ensureSeeded();
  const db = getDb();
  const existing = db.prepare("SELECT id FROM courses WHERE id = ?").get(id) as
    | { id: string }
    | undefined;
  if (!existing) return { status: "error", message: t("errors.notFound") };

  db.prepare(
    `UPDATE courses SET
       title_uz = ?, title_ru = ?, title_en = ?,
       summary_uz = ?, summary_ru = ?, summary_en = ?,
       description_uz = ?, description_ru = ?, description_en = ?,
       category = ?, level = ?, hours = ?, is_published = ?, updated_at = ?
     WHERE id = ?`,
  ).run(
    input.titleUz,
    input.titleRu || null,
    input.titleEn || null,
    input.summaryUz,
    input.summaryRu || null,
    input.summaryEn || null,
    input.descriptionUz || null,
    input.descriptionRu || null,
    input.descriptionEn || null,
    input.category as CourseCategory,
    input.level as CourseLevel,
    input.hours,
    input.published ? 1 : 0,
    new Date().toISOString(),
    id,
  );

  redirect(`/${locale}/admin/courses`);
}

export async function togglePublishAction(formData: FormData): Promise<void> {
  const locale = await getLocale();
  const admin = await requireAdmin();
  if (!admin) redirect(`/${locale}/dashboard`);

  const id = formString(formData, "id");
  await ensureSeeded();
  getDb()
    .prepare(
      "UPDATE courses SET is_published = CASE is_published WHEN 1 THEN 0 ELSE 1 END, updated_at = ? WHERE id = ?",
    )
    .run(new Date().toISOString(), id);

  redirect(`/${locale}/admin/courses`);
}

export async function deleteCourseAction(formData: FormData): Promise<void> {
  const locale = await getLocale();
  const admin = await requireAdmin();
  if (!admin) redirect(`/${locale}/dashboard`);

  const id = formString(formData, "id");
  await ensureSeeded();
  getDb().prepare("DELETE FROM courses WHERE id = ?").run(id);

  redirect(`/${locale}/admin/courses`);
}

export async function addLessonAction(formData: FormData): Promise<void> {
  const locale = await getLocale();
  const admin = await requireAdmin();
  if (!admin) redirect(`/${locale}/dashboard`);

  const courseId = formString(formData, "courseId");
  const titleUz = formString(formData, "titleUz");
  const titleRu = formString(formData, "titleRu");
  const titleEn = formString(formData, "titleEn");
  const durationMin = Number.parseInt(formString(formData, "durationMin") || "0", 10);

  if (!courseId || titleUz.length < 2) redirect(`/${locale}/admin/courses/${courseId}`);

  await ensureSeeded();
  const db = getDb();
  const course = db.prepare("SELECT id FROM courses WHERE id = ?").get(courseId) as
    | { id: string }
    | undefined;
  if (!course) redirect(`/${locale}/admin/courses`);

  const next = db
    .prepare("SELECT COALESCE(MAX(position), 0) + 1 AS position FROM lessons WHERE course_id = ?")
    .get(courseId) as { position: number };

  db.prepare(
    `INSERT INTO lessons (id, course_id, position, title_uz, title_ru, title_en, duration_min, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    randomUUID(),
    courseId,
    Number(next.position),
    titleUz,
    titleRu || null,
    titleEn || null,
    Number.isFinite(durationMin) ? Math.min(Math.max(durationMin, 0), 600) : 0,
    new Date().toISOString(),
  );

  redirect(`/${locale}/admin/courses/${courseId}`);
}

export async function deleteLessonAction(formData: FormData): Promise<void> {
  const locale = await getLocale();
  const admin = await requireAdmin();
  if (!admin) redirect(`/${locale}/dashboard`);

  const lessonId = formString(formData, "lessonId");
  const courseId = formString(formData, "courseId");

  await ensureSeeded();
  getDb().prepare("DELETE FROM lessons WHERE id = ?").run(lessonId);

  redirect(`/${locale}/admin/courses/${courseId}`);
}
