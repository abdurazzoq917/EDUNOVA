import type { Metadata } from "next";
import { ArrowRight, Plus } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: `/${locale}/faq` },
    openGraph: { title: t("metaTitle"), description: t("metaDescription") },
  };
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("faq");
  const items = t.raw("items") as { q: string; a: string }[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="divide-y divide-border/70 rounded-xl border border-border/80 bg-card px-5 shadow-card sm:px-7">
            {items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 text-[14.5px] font-medium leading-snug transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="max-w-2xl pb-5 text-[13px] leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-primary/15 bg-primary/[0.05] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold">{t("contactTitle")}</h2>
              <p className="mt-1 text-[13px] text-muted-foreground">{t("contactBody")}</p>
            </div>
            <Button asChild size="sm" className="shrink-0">
              <Link href="/contact">
                {t("contactCta")}
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
