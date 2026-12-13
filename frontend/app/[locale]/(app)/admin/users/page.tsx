import type { Metadata } from "next";
import { CheckCircle2, MinusCircle } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { listUsers } from "@/lib/courses";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AdminUsersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("admin");
  const tDashboard = await getTranslations("dashboard");
  const users = await listUsers();
  const dateFormatter = new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : locale === "en" ? "en-GB" : "uz-UZ", {
    dateStyle: "medium",
  });

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {t("eyebrow")}
        </p>
        <h1 className="text-2xl tracking-tight sm:text-[2rem]">{t("users.title")}</h1>
        <p className="max-w-2xl text-[12.5px] leading-relaxed text-muted-foreground">
          {t("users.subtitle")}
        </p>
      </header>

      <div className="overflow-x-auto rounded-xl border border-border/80 bg-card shadow-card">
        <table className="w-full min-w-[720px] text-left text-[12.5px]">
          <thead className="border-b border-border/70 bg-muted/40 text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                {t("users.columns.user")}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                {t("users.columns.role")}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                {t("users.columns.locale")}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                {t("users.columns.verified")}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                {t("users.columns.joined")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-muted/20">
                <td className="max-w-[280px] px-4 py-3">
                  <p className="truncate font-medium">{user.name}</p>
                  <p className="truncate text-[11px] text-muted-foreground">{user.email}</p>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={user.role === "admin" ? "success" : "outline"}>
                    {tDashboard(`roles.${user.role}`)}
                  </Badge>
                </td>
                <td className="px-4 py-3 uppercase text-muted-foreground">{user.locale}</td>
                <td className="px-4 py-3">
                  {user.emailVerified ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="size-3.5" />
                      {t("users.verifiedYes")}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <MinusCircle className="size-3.5" />
                      {t("users.verifiedNo")}
                    </span>
                  )}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {dateFormatter.format(new Date(user.createdAt))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-[11px] leading-relaxed text-muted-foreground">{t("users.note")}</p>
    </div>
  );
}
