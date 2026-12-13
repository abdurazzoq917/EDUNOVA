import { ArrowRight, Info } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { CourseCard } from "@/components/academy/course-card";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { courseCategories } from "@/lib/academy";
import { listPublishedCourses } from "@/lib/courses";

interface AcademyPreviewProps {
  locale: string;
}

export async function AcademyPreview({ locale }: AcademyPreviewProps) {
  const t = await getTranslations("academy");
  const courses = (await listPublishedCourses(locale)).slice(0, 6);

  return (
    <section
      id="academy"
      className="section-viewport border-t border-border/60 bg-muted/20 py-20 sm:py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
          <Button asChild variant="outline" className="hidden shrink-0 bg-background/60 lg:inline-flex">
            <Link href="/academy">
              {t("viewCatalog")}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            href="/academy"
            className="rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5 text-[11px] font-medium text-primary transition-colors hover:bg-primary/10"
          >
            {t("categories.all")}
          </Link>
          {courseCategories.map((category) => (
            <Link
              key={category}
              href={`/academy?track=${category}`}
              className="rounded-full border border-border/80 bg-background/60 px-3 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/25 hover:text-foreground"
            >
              {t(`categories.${category}`)}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3">
          <Info className="mt-0.5 size-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="text-[11.5px] leading-relaxed text-muted-foreground">{t("demoNotice")}</p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="mt-8 lg:hidden">
          <Button asChild variant="outline" className="w-full bg-background/60">
            <Link href="/academy">
              {t("viewCatalog")}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
