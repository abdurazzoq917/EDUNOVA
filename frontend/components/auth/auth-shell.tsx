"use client";

import type { ReactNode } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { LogoMark } from "@/components/brand/brand";
import { LocaleSwitcher } from "@/components/shared/locale-switcher";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Link } from "@/i18n/navigation";

interface AuthShellProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export function AuthShell({ children, title, subtitle }: AuthShellProps) {
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");
  const points = t.raw("brand.points") as string[];

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="EDUNOVA — home"
            className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <LogoMark className="size-8" />
            <span className="text-sm font-semibold uppercase tracking-[0.18em]">EDUNOVA</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="flex flex-1 items-stretch">
        <div className="mx-auto grid w-full max-w-6xl flex-1 lg:grid-cols-2">
          <div className="relative hidden overflow-hidden bg-navy-deep lg:block">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-grid-dark opacity-60" />
              <div className="absolute -left-20 top-10 size-80 rounded-full bg-blue-500/[0.14] blur-3xl" />
              <div className="absolute -right-24 bottom-0 size-72 rounded-full bg-cyan-400/[0.07] blur-3xl" />
              <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            </div>

            <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
              <LogoMark className="size-10" />

              <div>
                <h2 className="max-w-sm text-3xl leading-[1.15] text-white xl:text-[2.1rem]">
                  {t("brand.title")}
                </h2>
                <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-slate-300">
                  {t("brand.description")}
                </p>

                <ul className="mt-8 space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-[13px] text-slate-200">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-blue-200">
                        <Check className="size-3" strokeWidth={2.5} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                EDUNOVA
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
            <div className="mx-auto w-full max-w-sm">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" />
                {tCommon("backHome")}
              </Link>

              <div className="mt-6">
                <h1 className="text-2xl tracking-tight sm:text-[1.7rem]">{title}</h1>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                  {subtitle}
                </p>
              </div>

              <div className="mt-7">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
