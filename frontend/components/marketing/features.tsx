import { BrainCircuit, Check, ClipboardCheck, Code2, Cpu, School, Send, TrendingUp, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const features = [
  { key: "ai", icon: BrainCircuit, index: "01" },
  { key: "it", icon: Code2, index: "02" },
  { key: "robotics", icon: Cpu, index: "03" },
  { key: "school", icon: School, index: "04" },
] as const;

const extraIcons = [ClipboardCheck, TrendingUp, Users, Send];

export function Features() {
  const t = useTranslations("features");
  const extras = t.raw("extras") as string[];

  return (
    <section
      id="features"
      className="section-viewport border-t border-border/60 bg-muted/20 py-20 sm:py-28"
    >
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
          <div className="hidden shrink-0 pb-1 lg:block">
            <Badge variant="outline" className="gap-2 bg-background/60 px-3 py-1.5 text-[11px]">
              <span className="size-1.5 rounded-full bg-success" />
              {t("modulesBadge")}
            </Badge>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            const points = t.raw(`items.${feature.key}.points`) as string[];
            return (
              <article
                key={feature.key}
                className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-elevated sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-primary/[0.04] blur-2xl transition-colors duration-500 group-hover:bg-primary/[0.08]"
                />
                <div className="relative flex items-start justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-primary/15 bg-primary/[0.07] text-primary transition-colors group-hover:bg-primary/10">
                    <Icon className="size-5" />
                  </div>
                  <span aria-hidden="true" className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground/45">
                    {feature.index}
                  </span>
                </div>

                <h3 className="relative mt-5 text-lg font-semibold tracking-tight">
                  {t(`items.${feature.key}.title`)}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(`items.${feature.key}.description`)}
                </p>

                <ul className="relative mt-5 space-y-2 border-t border-border/60 pt-4">
                  {points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-[13px] text-foreground/80">
                      <span className="flex size-4 items-center justify-center rounded-full bg-success/10 text-success">
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-border/70 bg-background/60 px-4 py-3.5 sm:flex-row sm:items-center sm:gap-5 sm:px-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {t("extrasLabel")}
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-2.5">
            {extras.map((extra, index) => {
              const Icon = extraIcons[index] ?? ClipboardCheck;
              return (
                <span
                  key={extra}
                  className={cn(
                    "inline-flex items-center gap-1.5 text-[12.5px] font-medium text-foreground/75",
                  )}
                >
                  <Icon className="size-3.5 text-primary/80" />
                  {extra}
                </span>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
