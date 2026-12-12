"use client";

import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { localeNames, localeShort, useLocaleSwitch } from "@/hooks/use-locale-switch";
import { locales, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

interface LocaleSwitcherProps {
  className?: string;
  variant?: "header" | "footer";
  align?: "start" | "center" | "end";
}

export function LocaleSwitcher({ className, variant = "header", align = "end" }: LocaleSwitcherProps) {
  const t = useTranslations("language");
  const locale = useLocale() as Locale;
  const switchLocale = useLocaleSwitch();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant === "footer" ? "outline" : "ghost"}
          size={variant === "footer" ? "sm" : "sm"}
          className={cn(
            "gap-1.5 text-muted-foreground hover:text-foreground",
            variant === "footer" && "h-10 justify-between rounded-lg px-3",
            className,
          )}
          aria-label={t("label")}
        >
          <Globe className="size-4" />
          <span className="text-xs font-semibold tracking-wider">
            {variant === "footer" ? localeNames[locale] : localeShort[locale]}
          </span>
          <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="min-w-[11rem]">
        <DropdownMenuLabel>{t("label")}</DropdownMenuLabel>
        {locales.map((item) => (
          <DropdownMenuCheckItem
            key={item}
            checked={item === locale}
            onSelect={() => switchLocale(item)}
          >
            <span className="flex-1">{localeNames[item]}</span>
            <span className="text-[10px] font-semibold tracking-wider text-muted-foreground">
              {localeShort[item]}
            </span>
          </DropdownMenuCheckItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
