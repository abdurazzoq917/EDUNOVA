import type { Metadata } from "next";
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Layers, MailWarning, Users } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { StatCard, ProgressBar } from "@/components/app/stat-card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { requireUser } from "@/lib/auth";
import {
  getAdminStats,
  listStudentCourses,
  listTeachingCourses,
  type StudentCourse,
} from "@/lib/courses";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function DashboardPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const user = await requireUser(locale);
  const t = await getTranslations("dashboard");

  return (
    <div className="space-y-8">
      <header className="space-y-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {t(`subtitle.${user.role}`)}
        </p>
        <h1 className="text-2xl tracking-tight sm:text-[2rem]">
          {t("welcome", { name: user.name })}
        </h1>
      </header>

      {!user.emailVerified ? (
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3.5">
          <MailWarning className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="text-[12.5px] font-semibold">{t("unverified.title")}</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
              {t("unverified.body")}
            </p>
          </div>
        </div>
      ) : null}

      {user.role === "student" ? <StudentSection userId={user.id} locale={locale} /> : null}
      {user.role === "teacher" ? <TeacherSection locale={locale} /> : null}
      {user.role === "admin" ? <AdminSection /> : null}
    </div>
  );
}

async function StudentSection({ userId, locale }: { userId: string; locale: string }) {
  const t = await getTranslations("dashboard");
  const tAcademy = await getTranslations("academy");
  const courses = await listStudentCourses(userId, locale);

  const completedLessons = courses.reduce((sum, course) => sum + course.progress.completed, 0);
  const averageProgress =
    courses.length === 0
      ? 0
      : Math.round(courses.reduce((sum, course) => sum + course.progress.percent, 0) / courses.length);

  return (
    <div className="space-y-8">
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label={t("stats.enrolled")} value={courses.length} icon={BookOpen} />
        <StatCard label={t("stats.completedLessons")} value={completedLessons} icon={CheckCircle2} />
        <StatCard
          label={t("stats.avgProgress")}
          value={`${averageProgress}%`}
          icon={GraduationCap}
        />
      </div>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-lg tracking-tight">{t("student.coursesTitle")}</h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/academy">
              {t("student.browse")}
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </div>

        {courses.length === 0 ? (
          <EmptyState
            title={t("student.empty.title")}
            body={t("student.empty.body")}
            cta={t("student.empty.cta")}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <StudentCourseCard
                key={course.id}
                course={course}
                categoryLabel={tAcademy(`categories.${course.category}`)}
                labels={{
                  continue: t("student.continue"),
                  lessons: t("student.lessons", {
                    done: course.progress.completed,
                    total: course.progress.total,
                  }),
                  progress: t("student.progressLabel"),
                }}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function StudentCourseCard({
  course,
  categoryLabel,
  labels,
}: {
  course: StudentCourse;
  categoryLabel: string;
  labels: { continue: string; lessons: string; progress: string };
}) {
  return (
    <article className="flex flex-col rounded-xl border border-border/80 bg-card p-5 shadow-card">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
        {categoryLabel}
      </p>
      <h3 className="mt-1.5 text-[15px] font-semibold leading-snug">
        <Link href={`/academy/${course.slug}`} className="hover:text-primary">
          {course.title}
        </Link>
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
        {course.summary}
      </p>

      <div className="mt-auto space-y-2 pt-5">
        <ProgressBar percent={course.progress.percent} label={labels.progress} />
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>{labels.lessons}</span>
          <span className="font-medium text-foreground">{course.progress.percent}%</span>
        </div>
        <Button asChild size="sm" className="mt-1 w-full">
          <Link href={`/academy/${course.slug}`}>
            {labels.continue}
            <ArrowRight className="size-3.5" />
          </Link>
        </Button>
      </div>
    </article>
  );
}

async function TeacherSection({ locale }: { locale: string }) {
  const t = await getTranslations("dashboard");
  const courses = await listTeachingCourses(locale);
  const students = courses.reduce((sum, course) => sum + course.studentCount, 0);
  const lessons = courses.reduce((sum, course) => sum + course.lessonCount, 0);

  return (
    <div className="space-y-8">
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label={t("stats.courses")} value={courses.length} icon={BookOpen} />
        <StatCard label={t("stats.students")} value={students} icon={Users} />
        <StatCard label={t("stats.lessons")} value={lessons} icon={Layers} />
      </div>

      <div className="rounded-xl border border-primary/20 bg-primary/[0.04] px-4 py-3.5">
        <p className="text-[12.5px] font-semibold">{t("teacher.noteTitle")}</p>
        <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
          {t("teacher.noteBody")}
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-lg tracking-tight">{t("teacher.coursesTitle")}</h2>
        {courses.length === 0 ? (
          <EmptyState
            title={t("teacher.empty.title")}
            body={t("teacher.empty.body")}
            cta={t("teacher.empty.cta")}
          />
        ) : (
          <ul className="divide-y divide-border/70 overflow-hidden rounded-xl border border-border/80 bg-card shadow-card">
            {courses.map((course) => (
              <li key={course.id} className="flex flex-wrap items-center gap-3 px-4 py-3.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium">{course.view.title}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {t("teacher.rowMeta", {
                      lessons: course.lessonCount,
                      students: course.studentCount,
                    })}
                  </p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/academy/${course.slug}`}>
                    {t("teacher.open")}
                    <ArrowRight className="size-3.5" />
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

async function AdminSection() {
  const t = await getTranslations("dashboard");
  const stats = await getAdminStats();

  return (
    <div className="space-y-8">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("stats.users")} value={stats.users} icon={Users} />
        <StatCard label={t("stats.courses")} value={`${stats.published}/${stats.courses}`} icon={BookOpen} />
        <StatCard label={t("stats.enrollments")} value={stats.enrollments} icon={GraduationCap} />
        <StatCard label={t("stats.lessons")} value={stats.lessons} icon={Layers} />
      </div>

      <section className="space-y-4">
        <h2 className="text-lg tracking-tight">{t("admin.quickTitle")}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            href="/admin/courses"
            className="group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-4 shadow-card transition-colors hover:border-primary/30"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <BookOpen className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold">{t("admin.coursesLink")}</p>
              <p className="text-[11px] text-muted-foreground">{t("admin.coursesHint")}</p>
            </div>
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>

          <Link
            href="/admin/users"
            className="group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-4 shadow-card transition-colors hover:border-primary/30"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Users className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold">{t("admin.usersLink")}</p>
              <p className="text-[11px] text-muted-foreground">{t("admin.usersHint")}</p>
            </div>
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <p className="text-[11.5px] leading-relaxed text-muted-foreground">{t("admin.note")}</p>
      </section>
    </div>
  );
}

function EmptyState({ title, body, cta }: { title: string; body: string; cta: string }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-muted/20 px-6 py-12 text-center">
      <span className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <BookOpen className="size-5" />
      </span>
      <p className="mt-4 text-sm font-medium">{title}</p>
      <p className="mt-1.5 max-w-md text-[12px] leading-relaxed text-muted-foreground">{body}</p>
      <Button asChild size="sm" className="mt-5">
        <Link href="/academy">{cta}</Link>
      </Button>
    </div>
  );
}
