import type { Metadata } from "next";
import { ArrowUpRight, GraduationCap, Mail, School } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/shared/page-header";
import { Container } from "@/components/layout/container";
import { ContactForm } from "@/features/contact/contact-form";
import { siteConfig } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: `/${locale}/contact` },
    openGraph: { title: t("metaTitle"), description: t("metaDescription") },
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contact");

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

      <Container className="py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="min-w-0">
            <div className="rounded-xl border border-border/80 bg-card p-6 shadow-card">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/[0.08] text-primary">
                <Mail className="size-4.5" />
              </div>
              <h2 className="mt-4 text-base font-semibold">{t("emailTitle")}</h2>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                {t("emailBody")}
              </p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                {siteConfig.contactEmail}
                <ArrowUpRight className="size-3.5" />
              </a>
              <p className="mt-4 border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                {t("responseNote")}
              </p>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-xl border border-border/80 bg-card p-5">
                <div className="flex items-center gap-2 text-primary">
                  <School className="size-4" />
                  <h3 className="text-[13px] font-semibold">{t("schoolsTitle")}</h3>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
                  {t("schoolsBody")}
                </p>
              </div>
              <div className="rounded-xl border border-border/80 bg-card p-5">
                <div className="flex items-center gap-2 text-primary">
                  <GraduationCap className="size-4" />
                  <h3 className="text-[13px] font-semibold">{t("studentsTitle")}</h3>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
                  {t("studentsBody")}
                </p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </>
  );
}
