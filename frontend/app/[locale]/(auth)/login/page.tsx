import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/features/auth/login-form";
import { getSessionUser } from "@/lib/auth";
import { safeNext } from "@/lib/form";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string | string[] }>;
};

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth.login" });

  return {
    title: t("title"),
    description: t("subtitle"),
    robots: { index: false, follow: true },
  };
}

export default async function LoginPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { next } = await searchParams;
  setRequestLocale(locale);

  const user = await getSessionUser();
  if (user) redirect(`/${locale}/dashboard`);

  const t = await getTranslations("auth.login");
  const target = safeNext(typeof next === "string" ? next : null, `/${locale}/dashboard`);

  return (
    <AuthShell title={t("title")} subtitle={t("subtitle")}>
      <LoginForm next={target} />
    </AuthShell>
  );
}
