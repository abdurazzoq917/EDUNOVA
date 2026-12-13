import type { CourseCategory, CourseLevel, CourseView } from "@/lib/academy";

export type Locale = "uz" | "ru" | "en";

export interface CourseRecord {
  id: string;
  slug: string;
  titleUz: string;
  titleRu: string | null;
  titleEn: string | null;
  summaryUz: string;
  summaryRu: string | null;
  summaryEn: string | null;
  descriptionUz: string | null;
  descriptionRu: string | null;
  descriptionEn: string | null;
  category: CourseCategory;
  level: CourseLevel;
  hours: number;
  isPublished: boolean;
  isDemo: boolean;
  authorId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminCourseRow extends CourseRecord {
  lessonCount: number;
  studentCount: number;
  authorName: string | null;
}

export interface EnrollmentRow {
  id: string;
  courseId: string;
  createdAt: string;
}

export function pickLocale(locale: string, uz: string, ru?: string | null, en?: string | null) {
  if (locale === "ru") return (ru?.trim() || uz).toString();
  if (locale === "en") return (en?.trim() || uz).toString();
  return uz;
}

export function asLocale(value: string): Locale {
  return value === "ru" || value === "en" ? value : "uz";
}

export function toCourseView(record: CourseRecord, locale: string, lessonCount: number): CourseView {
  return {
    id: record.id,
    slug: record.slug,
    title: pickLocale(locale, record.titleUz, record.titleRu, record.titleEn),
    summary: pickLocale(locale, record.summaryUz, record.summaryRu, record.summaryEn),
    category: record.category,
    level: record.level,
    hours: record.hours,
    lessonCount,
    isDemo: record.isDemo,
    isPublished: record.isPublished,
  };
}

export function courseDescription(record: CourseRecord, locale: string): string {
  const fallback = pickLocale(locale, record.summaryUz, record.summaryRu, record.summaryEn);
  return pickLocale(
    locale,
    record.descriptionUz ?? fallback,
    record.descriptionRu ?? fallback,
    record.descriptionEn ?? fallback,
  );
}
