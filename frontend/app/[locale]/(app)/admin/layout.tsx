import { ShieldAlert } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getSessionUser } from "@/lib/auth";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function AdminLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const user = await getSessionUser();
  if (!user || user.role !== "admin") {
    const t = await getTranslations("admin");

    return (
      <div className="mx-auto flex max-w-lg flex-col items-center rounded-xl border border-border/80 bg-card px-6 py-14 text-center shadow-card">
        <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert className="size-6" />
        </span>
        <h1 className="mt-4 text-lg tracking-tight">{t("accessDenied.title")}</h1>
        <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
          {t("accessDenied.body")}
        </p>
        <Button asChild className="mt-6" size="sm">
          <Link href="/dashboard">{t("accessDenied.back")}</Link>
        </Button>
      </div>
    );
  }

  return children;
}
