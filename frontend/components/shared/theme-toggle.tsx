"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("theme");
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const Icon = !mounted ? Monitor : theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className={cn("text-muted-foreground hover:text-foreground", className)}
          aria-label={t("label")}
        >
          <Icon className="size-[18px]" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[11rem]">
        <DropdownMenuLabel>{t("label")}</DropdownMenuLabel>
        <DropdownMenuCheckItem checked={mounted && theme === "light"} onSelect={() => setTheme("light")}>
          <Sun className="text-muted-foreground" />
          {t("light")}
        </DropdownMenuCheckItem>
        <DropdownMenuCheckItem checked={mounted && theme === "dark"} onSelect={() => setTheme("dark")}>
          <Moon className="text-muted-foreground" />
          {t("dark")}
        </DropdownMenuCheckItem>
        <DropdownMenuCheckItem checked={mounted && theme === "system"} onSelect={() => setTheme("system")}>
          <Monitor className="text-muted-foreground" />
          {t("system")}
        </DropdownMenuCheckItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
