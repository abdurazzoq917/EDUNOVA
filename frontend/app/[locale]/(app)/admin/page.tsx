import type { Metadata } from "next";
import { ArrowRight, BookOpen, GraduationCap, Layers, ShieldCheck, Users } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { StatCard } from "@/components/app/stat-card";
import { Link } from "@/i18n/navigation";
import { getAdminStats } from "@/lib/courses";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AdminOverviewPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("admin");
  const stats = await getAdminStats();

  return (
    <div className="space-y-8">
      <header className="space-y-1.5">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <ShieldCheck className="size-3.5" />
          {t("eyebrow")}
        </p>
        <h1 className="text-2xl tracking-tight sm:text-[2rem]">{t("title")}</h1>
        <p className="max-w-2xl text-[12.5px] leading-relaxed text-muted-foreground">
          {t("subtitle")}
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("stats.users")} value={stats.users} icon={Users} />
        <StatCard
          label={t("stats.courses")}
          value={`${stats.published}/${stats.courses}`}
          hint={t("stats.coursesHint")}
          icon={BookOpen}
        />
        <StatCard label={t("stats.enrollments")} value={stats.enrollments} icon={GraduationCap} />
        <StatCard label={t("stats.lessons")} value={stats.lessons} icon={Layers} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          href="/admin/courses"
          className="group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-4 shadow-card transition-colors hover:border-primary/30"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BookOpen className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold">{t("courses.title")}</p>
            <p className="text-[11px] text-muted-foreground">{t("courses.subtitle")}</p>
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
            <p className="text-[13px] font-semibold">{t("users.title")}</p>
            <p className="text-[11px] text-muted-foreground">{t("users.subtitle")}</p>
          </div>
          <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <p className="rounded-xl border border-border/70 bg-muted/30 px-4 py-3 text-[11.5px] leading-relaxed text-muted-foreground">
        {t("scopeNote")}
      </p>
    </div>
  );
}
