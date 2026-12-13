import type { ReactNode } from "react";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { logoutAction } from "@/actions/auth";
import { AppNav } from "@/components/app/app-nav";
import { LogoMark } from "@/components/brand/brand";
import { LocaleSwitcher } from "@/components/shared/locale-switcher";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { UserRole } from "@/lib/auth";

interface AppShellProps {
  user: { name: string; email: string; role: UserRole };
  children: ReactNode;
}

export function AppShell({ user, children }: AppShellProps) {
  const t = useTranslations("dashboard");

  return (
    <div className="flex min-h-dvh flex-col bg-muted/20">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <LogoMark className="size-7" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.18em]">EDUNOVA</span>
          </Link>

          <span aria-hidden="true" className="hidden h-5 w-px bg-border sm:block" />

          <AppNav isAdmin={user.role === "admin"} />

          <div className="ml-auto flex items-center gap-1.5">
            <LocaleSwitcher />
            <ThemeToggle />
            <div className="ml-1 hidden flex-col items-end leading-tight sm:flex">
              <span className="max-w-[160px] truncate text-[12px] font-medium">{user.name}</span>
              <span className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                {t(`roles.${user.role}`)}
              </span>
            </div>
            <form action={logoutAction}>
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                aria-label={t("nav.signOut")}
                title={t("nav.signOut")}
              >
                <LogOut className="size-4" />
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {children}
      </main>

      <footer className="border-t border-border/60 bg-background">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="truncate">{user.email}</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-foreground">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
