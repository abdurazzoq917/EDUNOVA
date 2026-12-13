import type { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock3,
  Layers,
  Lock,
  Pencil,
  UserRoundCheck,
} from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { enrollAction, toggleLessonAction } from "@/actions/learning";
import { ProgressBar } from "@/components/app/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getSessionUser } from "@/lib/auth";
import { courseDescription, pickLocale } from "@/lib/course-model";
import {
  getCourseBySlug,
  getCourseProgress,
  isEnrolled,
  listLessons,
} from "@/lib/courses";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) return {};

  const tAcademy = await getTranslations({ locale, namespace: "academy" });
  const title = pickLocale(locale, course.titleUz, course.titleRu, course.titleEn);
  const description = pickLocale(locale, course.summaryUz, course.summaryRu, course.summaryEn);

  return {
    title: `${title} — ${tAcademy("eyebrow")}`,
    description,
    alternates: { canonical: `/${locale}/academy/${course.slug}` },
    openGraph: { title, description },
    robots: course.isPublished ? undefined : { index: false, follow: false },
  };
}

export default async function CoursePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("course");
  const tAcademy = await getTranslations("academy");
  const course = await getCourseBySlug(slug);
  const user = await getSessionUser();

  if (!course || (!course.isPublished && user?.role !== "admin")) {
    notFound();
  }

  const title = pickLocale(locale, course.titleUz, course.titleRu, course.titleEn);
  const lessons = await listLessons(course.id, locale, user?.id);
  const enrolled = user ? await isEnrolled(user.id, course.id) : false;
  const progress = user && enrolled ? await getCourseProgress(user.id, course.id) : null;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/academy"
        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        {t("backToCatalog")}
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="outline">{tAcademy(`categories.${course.category}`)}</Badge>
            <Badge variant="outline">{tAcademy(`levels.${course.level}`)}</Badge>
            {course.isDemo ? <Badge variant="demo">{tAcademy("demoBadge")}</Badge> : null}
            {!course.isPublished ? <Badge variant="secondary">{t("draft")}</Badge> : null}
          </div>

          <h1 className="mt-3 text-2xl leading-tight tracking-tight sm:text-[2.25rem]">{title}</h1>

          <p className="mt-3 max-w-3xl text-[13.5px] leading-relaxed text-muted-foreground">
            {courseDescription(course, locale)}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="size-4" />
              {tAcademy("lessons", { count: lessons.length })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-4" />
              {tAcademy("hours", { hours: course.hours })}
            </span>
          </div>

          {!course.isPublished ? (
            <p className="mt-5 rounded-lg border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3 text-[11.5px] leading-relaxed text-muted-foreground">
              {t("draftNote")}
            </p>
          ) : null}

          <section className="mt-8 space-y-3">
            <div>
              <h2 className="text-lg tracking-tight">{t("lessonsTitle")}</h2>
              <p className="mt-1 text-[11.5px] text-muted-foreground">{t("lessonsHint")}</p>
            </div>

            {lessons.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-8 text-center text-[12px] text-muted-foreground">
                {t("lessonsEmpty")}
              </p>
            ) : (
              <ol className="divide-y divide-border/60 overflow-hidden rounded-xl border border-border/80 bg-card shadow-card">
                {lessons.map((lesson) => {
                  const content = (
                    <>
                      <span
                        className={
                          lesson.completed
                            ? "text-primary"
                            : "text-muted-foreground/70"
                        }
                      >
                        {lesson.completed ? (
                          <CheckCircle2 className="size-4" />
                        ) : (
                          <Circle className="size-4" />
                        )}
                      </span>
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[10.5px] font-semibold tabular-nums text-muted-foreground">
                        {lesson.position}
                      </span>
                      <span
                        className={
                          lesson.completed
                            ? "min-w-0 flex-1 truncate text-[12.5px] text-muted-foreground line-through"
                            : "min-w-0 flex-1 truncate text-[12.5px]"
                        }
                      >
                        {lesson.title}
                      </span>
                      <span className="shrink-0 text-[10.5px] tabular-nums text-muted-foreground">
                        {t("minutes", { minutes: lesson.durationMin })}
                      </span>
                    </>
                  );

                  return (
                    <li key={lesson.id}>
                      {enrolled ? (
                        <form action={toggleLessonAction}>
                          <input type="hidden" name="lessonId" value={lesson.id} />
                          <input type="hidden" name="courseId" value={course.id} />
                          <input type="hidden" name="slug" value={course.slug} />
                          <input type="hidden" name="completed" value={lesson.completed ? "0" : "1"} />
                          <button
                            type="submit"
                            aria-label={
                              lesson.completed
                                ? t("markIncomplete", { title: lesson.title })
                                : t("markComplete", { title: lesson.title })
                            }
                            className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                          >
                            {content}
                          </button>
                        </form>
                      ) : (
                        <div className="flex items-center gap-3 px-4 py-3">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </section>
        </div>

        <aside className="h-fit rounded-xl border border-border/80 bg-card p-5 shadow-card lg:sticky lg:top-24">
          {user?.role === "admin" ? (
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold">
                <Pencil className="size-3.5 text-primary" />
                {t("adminTitle")}
              </p>
              <p className="text-[11.5px] leading-relaxed text-muted-foreground">
                {t("adminBody")}
              </p>
              <Button asChild size="sm" className="w-full">
                <Link href={`/admin/courses/${course.id}`}>{t("adminCta")}</Link>
              </Button>
            </div>
          ) : user?.role === "teacher" ? (
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold">
                <Lock className="size-3.5 text-primary" />
                {t("teacherTitle")}
              </p>
              <p className="text-[11.5px] leading-relaxed text-muted-foreground">
                {t("teacherBody")}
              </p>
              <Button asChild variant="outline" size="sm" className="w-full">
                <Link href="/dashboard">{t("backToDashboard")}</Link>
              </Button>
            </div>
          ) : !user ? (
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold">
                <Lock className="size-3.5 text-primary" />
                {t("loginTitle")}
              </p>
              <p className="text-[11.5px] leading-relaxed text-muted-foreground">
                {t("loginBody")}
              </p>
              <Button asChild size="sm" className="w-full">
                <Link
                  href={`/login?next=${encodeURIComponent(`/${locale}/academy/${course.slug}`)}`}
                >
                  {t("loginCta")}
                </Link>
              </Button>
              <Button asChild variant="ghost" size="sm" className="w-full">
                <Link href="/register">{t("registerCta")}</Link>
              </Button>
            </div>
          ) : enrolled && progress ? (
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold">
                <UserRoundCheck className="size-3.5 text-primary" />
                {t("enrolledTitle")}
              </p>
              <ProgressBar percent={progress.percent} label={t("progressLabel")} />
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{t("completedCount", { completed: progress.completed, total: progress.total })}</span>
                <span className="font-medium text-foreground">{progress.percent}%</span>
              </div>
              <p className="text-[11px] leading-relaxed text-muted-foreground">{t("enrolledHint")}</p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-[12.5px] font-semibold">{t("enrollTitle")}</p>
              <p className="text-[11.5px] leading-relaxed text-muted-foreground">{t("enrollBody")}</p>
              <form action={enrollAction}>
                <input type="hidden" name="courseId" value={course.id} />
                <input type="hidden" name="slug" value={course.slug} />
                <Button type="submit" size="sm" className="w-full">
                  {t("enrollCta")}
                </Button>
              </form>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
