"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import { getSessionUser } from "@/lib/auth";
import { ensureSeeded, getDb } from "@/lib/db";
import { formString } from "@/lib/form";

export async function enrollAction(formData: FormData): Promise<void> {
  const locale = await getLocale();
  const user = await getSessionUser();
  const slug = formString(formData, "slug");
  const courseId = formString(formData, "courseId");

  if (!user) {
    redirect(`/${locale}/login?next=${encodeURIComponent(`/${locale}/academy/${slug}`)}`);
  }
  if (user.role !== "student") redirect(`/${locale}/academy/${slug}`);

  await ensureSeeded();
  getDb()
    .prepare("INSERT OR IGNORE INTO enrollments (id, user_id, course_id, created_at) VALUES (?, ?, ?, ?)")
    .run(randomUUID(), user.id, courseId, new Date().toISOString());

  redirect(`/${locale}/academy/${slug}`);
}

export async function toggleLessonAction(formData: FormData): Promise<void> {
  const locale = await getLocale();
  const user = await getSessionUser();
  const slug = formString(formData, "slug");
  const lessonId = formString(formData, "lessonId");
  const courseId = formString(formData, "courseId");
  const completed = formString(formData, "completed") === "1";

  if (!user) {
    redirect(`/${locale}/login?next=${encodeURIComponent(`/${locale}/academy/${slug}`)}`);
  }

  await ensureSeeded();
  const db = getDb();

  const enrolled = db
    .prepare("SELECT 1 AS ok FROM enrollments WHERE user_id = ? AND course_id = ?")
    .get(user.id, courseId);

  if (!enrolled) redirect(`/${locale}/academy/${slug}`);

  const belongs = db
    .prepare("SELECT 1 AS ok FROM lessons WHERE id = ? AND course_id = ?")
    .get(lessonId, courseId);
  if (!belongs) redirect(`/${locale}/academy/${slug}`);

  if (completed) {
    db.prepare(
      "INSERT OR IGNORE INTO lesson_completions (user_id, lesson_id, completed_at) VALUES (?, ?, ?)",
    ).run(user.id, lessonId, new Date().toISOString());
  } else {
    db.prepare("DELETE FROM lesson_completions WHERE user_id = ? AND lesson_id = ?").run(
      user.id,
      lessonId,
    );
  }

  redirect(`/${locale}/academy/${slug}`);
}
