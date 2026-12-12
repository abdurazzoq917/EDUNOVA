import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalDocument } from "@/components/legal/legal-document";
import { PageHeader } from "@/components/shared/page-header";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal.terms" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: `/${locale}/terms` },
    robots: { index: false, follow: true },
  };
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("legal");
  const tTerms = await getTranslations("legal.terms");
  const sections = tTerms.raw("sections") as { title: string; body: string }[];

  return (
    <>
      <PageHeader eyebrow="EDUNOVA" title={tTerms("title")} description={tTerms("metaDescription")} />
      <LegalDocument
        intro={tTerms("intro")}
        updated={t("lastUpdated")}
        draft={t("draft")}
        sections={sections}
      />
    </>
  );
}
