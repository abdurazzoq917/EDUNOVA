import type { Metadata } from "next";
import { Pencil, Plus } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DeleteCourseButton } from "@/components/admin/delete-course-button";
import { togglePublishAction } from "@/actions/courses";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { pickLocale } from "@/lib/course-model";
import { listAllCourses } from "@/lib/courses";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AdminCoursesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("admin");
  const tAcademy = await getTranslations("academy");
  const courses = await listAllCourses();

  const confirmLabels = {
    delete: t("courses.delete"),
    confirm: t("courses.confirmDelete"),
    cancel: t("courses.cancel"),
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {t("eyebrow")}
          </p>
          <h1 className="text-2xl tracking-tight sm:text-[2rem]">{t("courses.title")}</h1>
          <p className="max-w-2xl text-[12.5px] leading-relaxed text-muted-foreground">
            {t("courses.subtitle")}
          </p>
        </div>
        <Button asChild className="shrink-0">
          <Link href="/admin/courses/new">
            <Plus className="size-4" />
            {t("courses.new")}
          </Link>
        </Button>
      </header>

      {courses.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-muted/20 px-6 py-12 text-center text-[12.5px] text-muted-foreground">
          {t("courses.empty")}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border/80 bg-card shadow-card">
          <table className="w-full min-w-[760px] text-left text-[12.5px]">
            <thead className="border-b border-border/70 bg-muted/40 text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t("courses.columns.course")}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t("courses.columns.category")}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t("courses.columns.lessons")}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t("courses.columns.students")}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {t("courses.columns.status")}
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  {t("courses.columns.actions")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {courses.map((course) => (
                <tr key={course.id} className="align-middle hover:bg-muted/20">
                  <td className="max-w-[260px] px-4 py-3">
                    <p className="truncate font-medium">
                      {pickLocale(locale, course.titleUz, course.titleRu, course.titleEn)}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10.5px] text-muted-foreground">
                      /{course.slug}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {tAcademy(`categories.${course.category}`)}
                    <span className="mx-1.5 text-border">·</span>
                    {tAcademy(`levels.${course.level}`)}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-muted-foreground">{course.lessonCount}</td>
                  <td className="px-4 py-3 tabular-nums text-muted-foreground">{course.studentCount}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant={course.isPublished ? "success" : "secondary"}>
                        {course.isPublished ? t("courses.published") : t("courses.draft")}
                      </Badge>
                      {course.isDemo ? <Badge variant="demo">{t("courses.demo")}</Badge> : null}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center justify-end gap-1">
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/admin/courses/${course.id}`}>
                          <Pencil className="size-3.5" />
                          {t("courses.edit")}
                        </Link>
                      </Button>
                      <form action={togglePublishAction}>
                        <input type="hidden" name="id" value={course.id} />
                        <Button type="submit" variant="ghost" size="sm">
                          {course.isPublished ? t("courses.unpublish") : t("courses.publish")}
                        </Button>
                      </form>
                      <DeleteCourseButton id={course.id} labels={confirmLabels} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-[11px] leading-relaxed text-muted-foreground">{t("courses.footnote")}</p>
    </div>
  );
}
