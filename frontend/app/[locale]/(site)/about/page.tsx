import type { Metadata } from "next";
import { ArrowUpRight, Check, Compass, LockKeyhole, MapPin, Sparkles } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: `/${locale}/about` },
    openGraph: { title: t("metaTitle"), description: t("metaDescription") },
  };
}

const valueIcons = [Sparkles, Compass, LockKeyhole, MapPin];

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("about");
  const values = t.raw("values.items") as { title: string; description: string }[];
  const shipped = t.raw("status.shipped") as string[];
  const next = t.raw("status.next") as string[];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="text-2xl leading-tight sm:text-3xl">{t("mission.title")}</h2>
            <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
              <p>{t("mission.body1")}</p>
              <p>{t("mission.body2")}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-muted/20 py-16 sm:py-20">
        <Container>
          <h2 className="text-2xl leading-tight sm:text-3xl">{t("values.title")}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => {
              const Icon = valueIcons[index] ?? Sparkles;
              return (
                <div
                  key={value.title}
                  className="rounded-xl border border-border/80 bg-card p-5 shadow-card sm:p-6"
                >
                  <div className="flex size-9 items-center justify-center rounded-lg bg-primary/[0.08] text-primary">
                    <Icon className="size-4" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold">{value.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {t("status.eyebrow")}
            </p>
            <h2 className="mt-3 text-2xl leading-tight sm:text-3xl">{t("status.title")}</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              {t("status.description")}
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-success/20 bg-success/[0.04] p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-semibold">{t("status.shippedTitle")}</h3>
                <Badge variant="success">{t("status.liveBadge")}</Badge>
              </div>
              <ul className="mt-4 space-y-2.5">
                {shipped.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] text-foreground/80">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                      <Check className="size-2.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border/80 bg-card p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-semibold">{t("status.nextTitle")}</h3>
                <Badge variant="outline">{t("status.roadmapBadge")}</Badge>
              </div>
              <ul className="mt-4 space-y-2.5">
                {next.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] text-foreground/80">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground">
                      <ArrowUpRight className="size-2.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-border/70 bg-muted/30 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[12px] leading-relaxed text-muted-foreground">
              {t("status.note")}
            </p>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-primary hover:underline"
            >
              {t("status.contactCta")}
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
