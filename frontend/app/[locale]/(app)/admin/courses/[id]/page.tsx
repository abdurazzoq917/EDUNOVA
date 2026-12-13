import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, Plus } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { addLessonAction } from "@/actions/courses";
import { CourseForm } from "@/components/admin/course-form";
import { DeleteLessonButton } from "@/components/admin/delete-lesson-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@/i18n/navigation";
import { courseDescription, pickLocale } from "@/lib/course-model";
import { getCourseById, listLessons } from "@/lib/courses";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ locale: string; id: string }>;
};

export default async function EditCoursePage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("admin");
  const tAcademy = await getTranslations("academy");
  const course = await getCourseById(id);
  if (!course) notFound();

  const lessons = await listLessons(course.id, locale);
  const title = pickLocale(locale, course.titleUz, course.titleRu, course.titleEn);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/courses"
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          {t("courses.backToList")}
        </Link>
      </div>

      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant={course.isPublished ? "success" : "secondary"}>
              {course.isPublished ? t("courses.published") : t("courses.draft")}
            </Badge>
            {course.isDemo ? <Badge variant="demo">{t("courses.demo")}</Badge> : null}
            <Badge variant="outline">{tAcademy(`categories.${course.category}`)}</Badge>
            <Badge variant="outline">{tAcademy(`levels.${course.level}`)}</Badge>
          </div>
          <h1 className="truncate text-2xl tracking-tight sm:text-[2rem]">{title}</h1>
          <p className="truncate font-mono text-[11px] text-muted-foreground">/{course.slug}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/academy/${course.slug}`}>
              {t("courses.viewPublic")}
              <ExternalLink className="size-3.5" />
            </Link>
          </Button>
        </div>
      </header>

      <p className="max-w-3xl text-[12.5px] leading-relaxed text-muted-foreground">
        {courseDescription(course, locale)}
      </p>

      <CourseForm
        mode="edit"
        initial={{
          id: course.id,
          titleUz: course.titleUz,
          titleRu: course.titleRu ?? "",
          titleEn: course.titleEn ?? "",
          summaryUz: course.summaryUz,
          summaryRu: course.summaryRu ?? "",
          summaryEn: course.summaryEn ?? "",
          descriptionUz: course.descriptionUz ?? "",
          descriptionRu: course.descriptionRu ?? "",
          descriptionEn: course.descriptionEn ?? "",
          category: course.category,
          level: course.level,
          hours: course.hours,
          published: course.isPublished,
        }}
      />

      <section className="space-y-4 rounded-xl border border-border/80 bg-card p-5 shadow-card">
        <div>
          <h2 className="text-sm font-semibold">{t("lessons.title")}</h2>
          <p className="mt-1 text-[11.5px] text-muted-foreground">
            {t("lessons.subtitle", { count: lessons.length })}
          </p>
        </div>

        {lessons.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-[12px] text-muted-foreground">
            {t("lessons.empty")}
          </p>
        ) : (
          <ol className="divide-y divide-border/60 overflow-hidden rounded-lg border border-border/70">
            {lessons.map((lesson) => (
              <li key={lesson.id} className="flex items-center gap-3 px-3 py-2.5">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[10.5px] font-semibold tabular-nums text-muted-foreground">
                  {lesson.position}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-medium">{lesson.title}</p>
                  <p className="text-[10.5px] text-muted-foreground">
                    {t("lessons.minutes", { minutes: lesson.durationMin })}
                  </p>
                </div>
                <DeleteLessonButton
                  lessonId={lesson.id}
                  courseId={course.id}
                  labels={{
                    delete: t("lessons.delete"),
                    confirm: t("courses.confirmDelete"),
                    cancel: t("courses.cancel"),
                  }}
                />
              </li>
            ))}
          </ol>
        )}

        <form action={addLessonAction} className="space-y-3 rounded-lg border border-border/70 bg-muted/20 p-4">
          <input type="hidden" name="courseId" value={course.id} />
          <p className="text-[12px] font-semibold">{t("lessons.addTitle")}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <Label htmlFor="lesson-title-uz">{t("lessons.titleUz")}</Label>
              <Input id="lesson-title-uz" name="titleUz" required maxLength={160} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lesson-title-ru">{t("lessons.titleRu")}</Label>
              <Input id="lesson-title-ru" name="titleRu" maxLength={160} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lesson-title-en">{t("lessons.titleEn")}</Label>
              <Input id="lesson-title-en" name="titleEn" maxLength={160} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lesson-duration">{t("lessons.duration")}</Label>
              <Input
                id="lesson-duration"
                name="durationMin"
                type="number"
                min={0}
                max={600}
                defaultValue={30}
              />
            </div>
          </div>
          <Button type="submit" size="sm">
            <Plus className="size-3.5" />
            {t("lessons.add")}
          </Button>
        </form>
      </section>
    </div>
  );
}
