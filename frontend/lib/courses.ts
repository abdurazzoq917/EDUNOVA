import { ensureSeeded, getDb } from "@/lib/db";
import {
  asLocale,
  pickLocale,
  toCourseView,
  type AdminCourseRow,
  type CourseRecord,
} from "@/lib/course-model";
import type { CourseCategory, CourseView, LessonView } from "@/lib/academy";

export type { AdminCourseRow, CourseRecord };

function mapCourse(row: Record<string, unknown>): CourseRecord {
  return {
    id: String(row.id),
    slug: String(row.slug),
    titleUz: String(row.title_uz),
    titleRu: row.title_ru == null ? null : String(row.title_ru),
    titleEn: row.title_en == null ? null : String(row.title_en),
    summaryUz: String(row.summary_uz),
    summaryRu: row.summary_ru == null ? null : String(row.summary_ru),
    summaryEn: row.summary_en == null ? null : String(row.summary_en),
    descriptionUz: row.description_uz == null ? null : String(row.description_uz),
    descriptionRu: row.description_ru == null ? null : String(row.description_ru),
    descriptionEn: row.description_en == null ? null : String(row.description_en),
    category: String(row.category) as CourseCategory,
    level: String(row.level) as "beginner" | "intermediate" | "advanced",
    hours: Number(row.hours),
    isPublished: Number(row.is_published) === 1,
    isDemo: Number(row.is_demo) === 1,
    authorId: row.author_id == null ? null : String(row.author_id),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function listPublishedCourses(
  locale: string,
  category?: CourseCategory,
): Promise<CourseView[]> {
  await ensureSeeded();
  const db = getDb();
  const rows = (
    category
      ? db
          .prepare(
            `SELECT c.*, (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count
             FROM courses c WHERE c.is_published = 1 AND c.category = ?
             ORDER BY c.created_at ASC`,
          )
          .all(category)
      : db
          .prepare(
            `SELECT c.*, (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count
             FROM courses c WHERE c.is_published = 1
             ORDER BY c.created_at ASC`,
          )
          .all()
  ) as Record<string, unknown>[];

  return rows.map((row) => toCourseView(mapCourse(row), locale, Number(row.lesson_count)));
}

export async function listAllCourses(): Promise<AdminCourseRow[]> {
  await ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT c.*,
        (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count,
        (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id) AS student_count,
        u.name AS author_name
       FROM courses c LEFT JOIN users u ON u.id = c.author_id
       ORDER BY c.created_at DESC`,
    )
    .all() as Record<string, unknown>[];

  return rows.map((row) => ({
    ...mapCourse(row),
    lessonCount: Number(row.lesson_count),
    studentCount: Number(row.student_count),
    authorName: row.author_name == null ? null : String(row.author_name),
  }));
}

export async function getCourseBySlug(slug: string): Promise<CourseRecord | null> {
  await ensureSeeded();
  const row = getDb().prepare("SELECT * FROM courses WHERE slug = ?").get(slug) as
    | Record<string, unknown>
    | undefined;
  return row ? mapCourse(row) : null;
}

export async function getCourseById(id: string): Promise<CourseRecord | null> {
  await ensureSeeded();
  const row = getDb().prepare("SELECT * FROM courses WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  return row ? mapCourse(row) : null;
}

export async function listLessons(
  courseId: string,
  locale: string,
  userId?: string,
): Promise<LessonView[]> {
  await ensureSeeded();
  const rows = getDb()
    .prepare(
      `SELECT l.*, CASE WHEN lc.lesson_id IS NULL THEN 0 ELSE 1 END AS completed
       FROM lessons l
       LEFT JOIN lesson_completions lc ON lc.lesson_id = l.id AND lc.user_id = ?
       WHERE l.course_id = ?
       ORDER BY l.position ASC`,
    )
    .all(userId ?? "", courseId) as Record<string, unknown>[];

  return rows.map((row) => ({
    id: String(row.id),
    position: Number(row.position),
    title: pickLocale(
      locale,
      String(row.title_uz),
      row.title_ru == null ? null : String(row.title_ru),
      row.title_en == null ? null : String(row.title_en),
    ),
    durationMin: Number(row.duration_min),
    completed: Number(row.completed) === 1,
  }));
}

export interface CourseProgress {
  completed: number;
  total: number;
  percent: number;
}

export async function getCourseProgress(userId: string, courseId: string): Promise<CourseProgress> {
  await ensureSeeded();
  const row = getDb()
    .prepare(
      `SELECT COUNT(l.id) AS total, COUNT(lc.lesson_id) AS completed
       FROM lessons l
       LEFT JOIN lesson_completions lc ON lc.lesson_id = l.id AND lc.user_id = ?
       WHERE l.course_id = ?`,
    )
    .get(userId, courseId) as { total: number; completed: number };

  const total = Number(row.total);
  const completed = Number(row.completed);
  return { completed, total, percent: total === 0 ? 0 : Math.round((completed / total) * 100) };
}

export async function isEnrolled(userId: string, courseId: string): Promise<boolean> {
  await ensureSeeded();
  const row = getDb()
    .prepare("SELECT 1 AS ok FROM enrollments WHERE user_id = ? AND course_id = ?")
    .get(userId, courseId) as { ok: number } | undefined;
  return Boolean(row);
}

export interface StudentCourse extends CourseView {
  progress: CourseProgress;
  enrolledAt: string;
}

export async function listStudentCourses(userId: string, locale: string): Promise<StudentCourse[]> {
  await ensureSeeded();
  const rows = getDb()
    .prepare(
      `SELECT c.*, e.created_at AS enrolled_at,
        (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count,
        (SELECT COUNT(*) FROM lessons l
           JOIN lesson_completions lc ON lc.lesson_id = l.id
          WHERE l.course_id = c.id AND lc.user_id = ?) AS completed_count
       FROM enrollments e JOIN courses c ON c.id = e.course_id
       WHERE e.user_id = ? AND c.is_published = 1
       ORDER BY e.created_at DESC`,
    )
    .all(userId, userId) as Record<string, unknown>[];

  return rows.map((row) => {
    const lessonCount = Number(row.lesson_count);
    const completed = Number(row.completed_count);
    return {
      ...toCourseView(mapCourse(row), locale, lessonCount),
      progress: {
        completed,
        total: lessonCount,
        percent: lessonCount === 0 ? 0 : Math.round((completed / lessonCount) * 100),
      },
      enrolledAt: String(row.enrolled_at),
    };
  });
}

export interface TeacherCourse extends AdminCourseRow {
  view: CourseView;
}

export async function listTeachingCourses(locale: string): Promise<TeacherCourse[]> {
  await ensureSeeded();
  const rows = getDb()
    .prepare(
      `SELECT c.*,
        (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count,
        (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id) AS student_count
       FROM courses c WHERE c.is_published = 1
       ORDER BY c.created_at DESC`,
    )
    .all() as Record<string, unknown>[];

  return rows.map((row) => {
    const record = mapCourse(row);
    const lessonCount = Number(row.lesson_count);
    return {
      ...record,
      lessonCount,
      studentCount: Number(row.student_count),
      authorName: null,
      view: toCourseView(record, locale, lessonCount),
    };
  });
}

export interface AdminStats {
  users: number;
  students: number;
  teachers: number;
  courses: number;
  published: number;
  enrollments: number;
  lessons: number;
}

export async function getAdminStats(): Promise<AdminStats> {
  await ensureSeeded();
  const db = getDb();
  const count = (sql: string, ...params: string[]) =>
    Number((db.prepare(sql).get(...params) as { count: number }).count);

  return {
    users: count("SELECT COUNT(*) AS count FROM users"),
    students: count("SELECT COUNT(*) AS count FROM users WHERE role = 'student'"),
    teachers: count("SELECT COUNT(*) AS count FROM users WHERE role = 'teacher'"),
    courses: count("SELECT COUNT(*) AS count FROM courses"),
    published: count("SELECT COUNT(*) AS count FROM courses WHERE is_published = 1"),
    enrollments: count("SELECT COUNT(*) AS count FROM enrollments"),
    lessons: count("SELECT COUNT(*) AS count FROM lessons"),
  };
}

export interface AdminUserRow {
  id: string;
  email: string;
  name: string;
  role: "student" | "teacher" | "admin";
  locale: string;
  emailVerified: boolean;
  createdAt: string;
}

export async function listUsers(): Promise<AdminUserRow[]> {
  await ensureSeeded();
  const rows = getDb()
    .prepare(
      "SELECT id, email, name, role, locale, email_verified, created_at FROM users ORDER BY created_at DESC",
    )
    .all() as Record<string, unknown>[];

  return rows.map((row) => ({
    id: String(row.id),
    email: String(row.email),
    name: String(row.name),
    role: String(row.role) as AdminUserRow["role"],
    locale: asLocale(String(row.locale)),
    emailVerified: Number(row.email_verified) === 1,
    createdAt: String(row.created_at),
  }));
}

export async function countEnrolledStudents(courseId: string): Promise<number> {
  await ensureSeeded();
  const row = getDb()
    .prepare("SELECT COUNT(*) AS count FROM enrollments WHERE course_id = ?")
    .get(courseId) as { count: number };
  return Number(row.count);
}
