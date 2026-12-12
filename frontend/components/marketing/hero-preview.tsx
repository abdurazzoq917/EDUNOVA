import {
  ArrowRight,
  BookOpen,
  Bot,
  CalendarDays,
  ClipboardCheck,
  Code2,
  Cpu,
  Flame,
  LayoutDashboard,
  Lock,
  Search,
  Send,
  Sparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { LogoMark } from "@/components/brand/brand";
import { Badge } from "@/components/ui/badge";

export function HeroPreview() {
  const t = useTranslations("preview");

  const nav = [
    { key: "dashboard", icon: LayoutDashboard, active: true },
    { key: "ai", icon: Sparkles, active: false },
    { key: "courses", icon: BookOpen, active: false },
    { key: "robotics", icon: Cpu, active: false },
    { key: "tests", icon: ClipboardCheck, active: false },
  ] as const;

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-x-6 -top-6 h-32 rounded-[2.5rem] bg-primary/10 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-elevated">
        <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-muted/40 px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
          </div>
          <div className="hidden items-center gap-1.5 rounded-md border border-border/70 bg-background/70 px-2.5 py-1 text-[10px] text-muted-foreground sm:flex">
            <Lock className="size-2.5" />
            {t("app")}
          </div>
          <Badge variant="outline" className="gap-1.5 bg-background/60 px-2 py-0 text-[10px]">
            <span className="size-1.5 rounded-full bg-success" />
            {t("badge")}
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[184px_minmax(0,1fr)]">
          <aside className="hidden flex-col border-r border-border/70 bg-muted/20 p-3 sm:flex">
            <div className="flex items-center gap-2 px-2 py-1.5">
              <LogoMark className="size-6 rounded-md" />
              <span className="text-[10px] font-semibold tracking-[0.16em] text-foreground">
                EDUNOVA
              </span>
            </div>
            <nav className="mt-4 space-y-0.5" aria-hidden="true">
              {nav.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.key}
                    className={
                      item.active
                        ? "flex items-center gap-2 rounded-md bg-primary/10 px-2 py-1.5 text-[11px] font-medium text-primary"
                        : "flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] text-muted-foreground"
                    }
                  >
                    <Icon className="size-3.5" />
                    {t(`nav.${item.key}`)}
                  </div>
                );
              })}
            </nav>
            <div className="mt-auto rounded-lg border border-border/70 bg-background/70 p-2.5">
              <div className="flex items-center gap-2">
                <div className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-[9px] font-semibold text-primary">
                  ED
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-medium text-foreground">EDUNOVA</p>
                  <p className="truncate text-[9px] text-muted-foreground">{t("badgeLabel")}</p>
                </div>
              </div>
            </div>
          </aside>

          <div className="p-3.5 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {t("date")}
                </p>
                <h3 className="mt-1 text-[15px] font-semibold leading-tight sm:text-lg">
                  {t("greeting")}
                </h3>
                <p className="mt-0.5 truncate text-[10px] text-muted-foreground sm:text-[11px]">
                  {t("greetingSub")}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <div className="hidden h-7 w-36 items-center gap-1.5 rounded-md border border-border/70 bg-background/60 px-2 text-[9px] text-muted-foreground md:flex">
                  <Search className="size-3" />
                  {t("search")}
                </div>
                <div className="flex size-7 items-center justify-center rounded-full bg-primary text-[9px] font-semibold text-primary-foreground">
                  ED
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:grid-cols-3">
              <div className="rounded-lg border border-border/70 bg-background/60 p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[9px] uppercase tracking-wide text-muted-foreground">
                    {t("stats.courses")}
                  </p>
                  <BookOpen className="size-3.5 shrink-0 text-primary" />
                </div>
                <p className="mt-1.5 text-sm font-semibold">{t("statsValue.courses")}</p>
              </div>
              <div className="rounded-lg border border-border/70 bg-background/60 p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[9px] uppercase tracking-wide text-muted-foreground">
                    {t("stats.nextLesson")}
                  </p>
                  <CalendarDays className="size-3.5 shrink-0 text-primary" />
                </div>
                <p className="mt-1.5 truncate text-xs font-semibold">{t("statsValue.nextLesson")}</p>
              </div>
              <div className="col-span-2 rounded-lg border border-border/70 bg-background/60 p-2.5 sm:col-span-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[9px] uppercase tracking-wide text-muted-foreground">
                    {t("stats.streak")}
                  </p>
                  <Flame className="size-3.5 shrink-0 text-primary" />
                </div>
                <p className="mt-1.5 text-sm font-semibold">{t("statsValue.streak")}</p>
              </div>
            </div>

            <div className="mt-2.5 grid gap-2.5 md:grid-cols-[1.08fr_1fr]">
              <div className="rounded-lg border border-border/70 bg-background/60 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {t("coursesTitle")}
                  </p>
                  <ArrowRight className="size-3.5 text-muted-foreground" />
                </div>
                <div className="mt-2.5 rounded-md border border-border/60 bg-card p-2.5">
                  <div className="flex items-start gap-2.5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Code2 className="size-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold">{t("courseTitle")}</p>
                      <p className="mt-0.5 truncate text-[9px] text-muted-foreground">
                        {t("courseMeta")}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-[62%] rounded-full bg-primary" />
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[9px] font-medium text-muted-foreground">{t("progress")}</span>
                    <span className="flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-[9px] font-medium text-primary-foreground">
                      {t("continue")}
                      <ArrowRight className="size-2.5" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-border/70 bg-background/60 p-3">
                <div className="flex items-center gap-1.5">
                  <span className="flex size-5 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Sparkles className="size-3" />
                  </span>
                  <p className="min-w-0 flex-1 truncate text-[10px] font-semibold">{t("aiTitle")}</p>
                  <span className="rounded border border-border/60 px-1 py-0.5 text-[8px] font-semibold tracking-wide text-muted-foreground">
                    {t("aiBadge")}
                  </span>
                </div>
                <div className="mt-2.5 space-y-1.5">
                  <div className="ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-primary px-2.5 py-1.5 text-[9px] leading-relaxed text-primary-foreground">
                    {t("aiQuestion")}
                  </div>
                  <div className="max-w-[92%] rounded-lg rounded-bl-sm border border-border/60 bg-card px-2.5 py-1.5">
                    <div className="flex items-center gap-1 text-[8px] font-semibold text-primary">
                      <Bot className="size-2.5" />
                      {t("aiTitle")}
                    </div>
                    <p className="mt-1 text-[9px] leading-relaxed text-muted-foreground">
                      {t("aiAnswer")}
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1.5 rounded-md border border-border/60 bg-card px-2 py-1.5">
                  <p className="min-w-0 flex-1 truncate text-[8px] text-muted-foreground">
                    {t("aiPlaceholder")}
                  </p>
                  <Send className="size-2.5 text-primary" />
                </div>
              </div>
            </div>

            <div className="mt-2.5 hidden items-center gap-2.5 rounded-lg border border-border/70 bg-background/60 px-3 py-2 md:flex">
              <span className="flex size-6 items-center justify-center rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <CalendarDays className="size-3" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10px] font-medium">{t("activityItem")}</p>
                <p className="truncate text-[9px] text-muted-foreground">{t("activityMeta")}</p>
              </div>
              <span className="rounded-full border border-border/70 px-2 py-0.5 text-[8px] font-medium text-muted-foreground">
                {t("activityTitle")}
              </span>
            </div>
          </div>
        </div>
      </div>

      <span className="absolute -bottom-3 right-4 hidden rounded-full border border-border bg-background px-3 py-1 text-[10px] font-medium text-muted-foreground shadow-sm lg:inline-flex">
        {t("badgeLabel")}
      </span>
    </div>
  );
}
