import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CourseForm } from "@/components/admin/course-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function NewCoursePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("admin");

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {t("eyebrow")}
        </p>
        <h1 className="text-2xl tracking-tight sm:text-[2rem]">{t("form.createTitle")}</h1>
        <p className="max-w-2xl text-[12.5px] leading-relaxed text-muted-foreground">
          {t("form.createSubtitle")}
        </p>
      </header>

      <CourseForm mode="create" />
    </div>
  );
}
