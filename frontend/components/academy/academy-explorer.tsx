"use client";

import * as React from "react";
import { Info, SearchX } from "lucide-react";
import { useTranslations } from "next-intl";
import { CourseCard } from "@/components/academy/course-card";
import { Button } from "@/components/ui/button";
import { academyCourses, courseCategories, type CourseCategory } from "@/lib/academy";
import { cn } from "@/lib/utils";

type Filter = CourseCategory | "all";

interface AcademyExplorerProps {
  initialCategory?: Filter;
}

export function AcademyExplorer({ initialCategory = "all" }: AcademyExplorerProps) {
  const t = useTranslations("academyPage");
  const tAcademy = useTranslations("academy");
  const [active, setActive] = React.useState<Filter>(initialCategory);

  const filtered =
    active === "all" ? academyCourses : academyCourses.filter((course) => course.category === active);

  const filters: Filter[] = ["all", ...courseCategories];

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={t("filterLabel")}
          >
            {filters.map((filter) => {
              const isActive = filter === active;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActive(filter)}
                  aria-pressed={isActive}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors",
                    isActive
                      ? "border-primary/25 bg-primary/10 text-primary"
                      : "border-border/80 bg-background text-muted-foreground hover:border-primary/20 hover:text-foreground",
                  )}
                >
                  {tAcademy(`categories.${filter}`)}
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="text-[12px] font-medium text-muted-foreground">
            {t("resultCount", { count: filtered.length })}
          </p>
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3">
          <Info className="mt-0.5 size-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="text-[11.5px] leading-relaxed text-muted-foreground">{t("demoNotice")}</p>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center rounded-xl border border-dashed border-border bg-muted/20 px-6 py-14 text-center">
            <span className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <SearchX className="size-5" />
            </span>
            <p className="mt-4 text-sm font-medium">{t("empty")}</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={() => setActive("all")}>
              {t("emptyCta")}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
