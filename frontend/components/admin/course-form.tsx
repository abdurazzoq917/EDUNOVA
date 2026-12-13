"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { createCourseAction, updateCourseAction } from "@/actions/courses";
import { FormError } from "@/components/auth/form-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@/i18n/navigation";
import { courseCategories, courseLevels } from "@/lib/academy";
import { initialFormState } from "@/lib/form";

export interface CourseFormValues {
  id?: string;
  titleUz: string;
  titleRu: string;
  titleEn: string;
  summaryUz: string;
  summaryRu: string;
  summaryEn: string;
  descriptionUz: string;
  descriptionRu: string;
  descriptionEn: string;
  category: string;
  level: string;
  hours: number;
  published: boolean;
}

interface CourseFormProps {
  mode: "create" | "edit";
  initial?: CourseFormValues;
}

export function CourseForm({ mode, initial }: CourseFormProps) {
  const t = useTranslations("admin");
  const tAcademy = useTranslations("academy");
  const action = mode === "create" ? createCourseAction : updateCourseAction;
  const [state, formAction, pending] = React.useActionState(action, initialFormState);

  const value = (key: keyof CourseFormValues) => {
    const echoed = state.values?.[key as string];
    if (echoed !== undefined) return echoed;
    const original = initial?.[key];
    return original === undefined || original === null ? "" : String(original);
  };

  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-6">
      {state.status === "error" && state.message ? <FormError message={state.message} /> : null}
      {initial?.id ? <input type="hidden" name="id" value={initial.id} /> : null}

      <section className="space-y-4 rounded-xl border border-border/80 bg-card p-5 shadow-card">
        <div>
          <h2 className="text-sm font-semibold">{t("form.contentTitle")}</h2>
          <p className="mt-1 text-[11.5px] text-muted-foreground">{t("form.contentHint")}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="course-title-uz">{t("form.titleUz")}</Label>
            <Input
              id="course-title-uz"
              name="titleUz"
              defaultValue={value("titleUz")}
              aria-invalid={Boolean(errors.titleUz)}
              maxLength={120}
            />
            {errors.titleUz ? <p className="text-xs text-destructive">{errors.titleUz}</p> : null}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="course-title-ru">{t("form.titleRu")}</Label>
            <Input id="course-title-ru" name="titleRu" defaultValue={value("titleRu")} maxLength={120} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="course-title-en">{t("form.titleEn")}</Label>
            <Input id="course-title-en" name="titleEn" defaultValue={value("titleEn")} maxLength={120} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="course-summary-uz">{t("form.summaryUz")}</Label>
            <Textarea
              id="course-summary-uz"
              name="summaryUz"
              rows={3}
              defaultValue={value("summaryUz")}
              aria-invalid={Boolean(errors.summaryUz)}
              maxLength={400}
            />
            {errors.summaryUz ? (
              <p className="text-xs text-destructive">{errors.summaryUz}</p>
            ) : null}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="course-summary-ru">{t("form.summaryRu")}</Label>
            <Textarea id="course-summary-ru" name="summaryRu" rows={3} defaultValue={value("summaryRu")} maxLength={400} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="course-summary-en">{t("form.summaryEn")}</Label>
            <Textarea id="course-summary-en" name="summaryEn" rows={3} defaultValue={value("summaryEn")} maxLength={400} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="course-description-uz">{t("form.descriptionUz")}</Label>
            <Textarea
              id="course-description-uz"
              name="descriptionUz"
              rows={4}
              defaultValue={value("descriptionUz")}
              aria-invalid={Boolean(errors.descriptionUz)}
              maxLength={4000}
            />
            {errors.descriptionUz ? (
              <p className="text-xs text-destructive">{errors.descriptionUz}</p>
            ) : null}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="course-description-ru">{t("form.descriptionRu")}</Label>
            <Textarea
              id="course-description-ru"
              name="descriptionRu"
              rows={4}
              defaultValue={value("descriptionRu")}
              maxLength={4000}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="course-description-en">{t("form.descriptionEn")}</Label>
            <Textarea
              id="course-description-en"
              name="descriptionEn"
              rows={4}
              defaultValue={value("descriptionEn")}
              maxLength={4000}
            />
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-xl border border-border/80 bg-card p-5 shadow-card">
        <h2 className="text-sm font-semibold">{t("form.settingsTitle")}</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <Label htmlFor="course-category">{t("form.category")}</Label>
            <select
              id="course-category"
              name="category"
              defaultValue={value("category") || courseCategories[0]}
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {courseCategories.map((category) => (
                <option key={category} value={category}>
                  {tAcademy(`categories.${category}`)}
                </option>
              ))}
            </select>
            {errors.category ? <p className="text-xs text-destructive">{errors.category}</p> : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="course-level">{t("form.level")}</Label>
            <select
              id="course-level"
              name="level"
              defaultValue={value("level") || courseLevels[0]}
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {courseLevels.map((level) => (
                <option key={level} value={level}>
                  {tAcademy(`levels.${level}`)}
                </option>
              ))}
            </select>
            {errors.level ? <p className="text-xs text-destructive">{errors.level}</p> : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="course-hours">{t("form.hours")}</Label>
            <Input
              id="course-hours"
              name="hours"
              type="number"
              min={0}
              max={1000}
              defaultValue={value("hours") || "0"}
              aria-invalid={Boolean(errors.hours)}
            />
            {errors.hours ? <p className="text-xs text-destructive">{errors.hours}</p> : null}
          </div>

          <div className="space-y-1.5">
            <span className="text-sm font-medium leading-none">{t("form.published")}</span>
            <label className="flex h-10 cursor-pointer items-center gap-2.5 rounded-lg border border-input bg-background px-3 text-[12.5px]">
              <input
                type="checkbox"
                name="published"
                defaultChecked={initial?.published ?? false}
                className="size-4 rounded border-input accent-primary"
              />
              {t("form.publishedHint")}
            </label>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit" disabled={pending}>
          {pending
            ? t("form.saving")
            : mode === "create"
              ? t("form.submitCreate")
              : t("form.submitSave")}
        </Button>
        <Button asChild variant="ghost">
          <Link href="/admin/courses">{t("form.cancel")}</Link>
        </Button>
      </div>
    </form>
  );
}
