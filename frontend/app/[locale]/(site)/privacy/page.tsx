import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalDocument } from "@/components/legal/legal-document";
import { PageHeader } from "@/components/shared/page-header";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal.privacy" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: `/${locale}/privacy` },
    robots: { index: false, follow: true },
  };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("legal");
  const tPrivacy = await getTranslations("legal.privacy");
  const sections = tPrivacy.raw("sections") as { title: string; body: string }[];

  return (
    <>
      <PageHeader
        eyebrow="EDUNOVA"
        title={tPrivacy("title")}
        description={tPrivacy("metaDescription")}
      />
      <LegalDocument
        intro={tPrivacy("intro")}
        updated={t("lastUpdated")}
        draft={t("draft")}
        sections={sections}
      />
    </>
  );
}
