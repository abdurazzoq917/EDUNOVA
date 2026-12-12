"use client";

import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Brand } from "@/components/brand/brand";
import { ThemeSegmented } from "@/components/shared/theme-segmented";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Link } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/routing";
import { localeNames, localeShort, useLocaleSwitch } from "@/hooks/use-locale-switch";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const navItems = [
  { key: "features", href: "/#features" },
  { key: "academy", href: "/academy" },
  { key: "robotics", href: "/#robotics" },
  { key: "about", href: "/about" },
] as const;

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const t = useTranslations("nav");
  const tLang = useTranslations("language");
  const tTheme = useTranslations("theme");
  const locale = useLocale() as Locale;
  const switchLocale = useLocaleSwitch();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" closeLabel={t("close")} className="p-0 lg:hidden">
        <SheetTitle className="sr-only">EDUNOVA</SheetTitle>
        <div className="flex h-full flex-col">
          <div className="flex h-[72px] shrink-0 items-center border-b border-border/70 px-5 pr-14">
            <Link href="/" onClick={() => onOpenChange(false)} aria-label="EDUNOVA">
              <Brand markClassName="size-8" />
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <nav className="flex flex-col" aria-label="Main">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  className="flex items-center justify-between rounded-lg py-3.5 text-[15px] font-medium text-foreground/90 transition-colors hover:text-primary"
                >
                  {t(item.key)}
                  <ArrowRight className="size-4 text-muted-foreground/60" />
                </Link>
              ))}
            </nav>

            <Separator className="my-5" />

            <div className="space-y-5">
              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {tLang("label")}
                </p>
                <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={tLang("label")}>
                  {locales.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => switchLocale(item)}
                      className={cn(
                        "flex h-9 items-center justify-center gap-1.5 rounded-lg border text-xs font-medium transition-colors",
                        item === locale
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:text-foreground",
                      )}
                      aria-pressed={item === locale}
                      title={localeNames[item]}
                    >
                      <span className="font-semibold tracking-wider">{localeShort[item]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {tTheme("label")}
                </p>
                <ThemeSegmented />
              </div>

            </div>
          </div>

          <div className="shrink-0 space-y-2 border-t border-border/70 bg-muted/30 p-5">
            <Button asChild variant="outline" className="w-full">
              <Link href="/login" onClick={() => onOpenChange(false)}>
                {t("login")}
              </Link>
            </Button>
            <Button asChild className="w-full">
              <Link href="/register" onClick={() => onOpenChange(false)}>
                {t("getStarted")}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
