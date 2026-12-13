import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AcademyExplorer } from "@/components/academy/academy-explorer";
import { PageHeader } from "@/components/shared/page-header";
import { courseCategories, type CourseCategory } from "@/lib/academy";
import { listPublishedCourses } from "@/lib/courses";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ track?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "academyPage" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: `/${locale}/academy` },
    openGraph: { title: t("metaTitle"), description: t("metaDescription") },
  };
}

function parseTrack(value: string | string[] | undefined): CourseCategory | "all" {
  if (typeof value !== "string") return "all";
  return (courseCategories as readonly string[]).includes(value)
    ? (value as CourseCategory)
    : "all";
}

export default async function AcademyPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("academyPage");
  const { track } = await searchParams;
  const courses = await listPublishedCourses(locale);

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      <AcademyExplorer courses={courses} initialCategory={parseTrack(track)} />
    </>
  );
}
