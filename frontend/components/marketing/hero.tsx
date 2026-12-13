import { ArrowRight, GraduationCap, Presentation, School, ShieldCheck, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/container";
import { HeroPreview } from "@/components/marketing/hero-preview";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function Hero() {
  const t = useTranslations("hero");

  const audience = [
    { key: "students", icon: GraduationCap },
    { key: "teachers", icon: Presentation },
    { key: "schools", icon: School },
    { key: "admins", icon: ShieldCheck },
  ] as const;

  return (
    <section className="section-viewport relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid mask-radial-fade opacity-60" />
        <div className="absolute -top-32 left-1/2 h-[540px] w-[min(900px,100vw)] -translate-x-1/2 rounded-full bg-primary/[0.08] blur-3xl" />
        <div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-violet-500/[0.06] blur-3xl" />
      </div>

      <Container className="relative pb-12 pt-14 sm:pt-20 lg:pb-16 lg:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/70 py-1.5 pl-2 pr-3.5 text-[11px] font-medium text-muted-foreground shadow-sm backdrop-blur sm:text-xs">
              <span className="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Sparkles className="size-3" />
              </span>
              {t("badge")}
            </span>
          </div>

          <h1
            className="mt-6 animate-fade-up text-[2.35rem] leading-[1.06] tracking-[-0.03em] sm:text-[3.4rem] lg:text-[4.25rem]"
            style={{ animationDelay: "80ms" }}
          >
            {t("titleLine1")}
            <br />
            <span className="text-gradient-brand inline-block pb-1">{t("titleLine2")}</span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-xl animate-fade-up text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]"
            style={{ animationDelay: "160ms" }}
          >
            {t("description")}
          </p>

          <div
            className="mt-8 flex animate-fade-up flex-col items-center justify-center gap-3 px-2 sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            <Button asChild size="lg" className="group w-full sm:w-auto">
              <Link href="/#features">
                {t("primary")}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full bg-background/70 sm:w-auto">
              <Link href="/register">{t("secondary")}</Link>
            </Button>
          </div>

          <p
            className="mt-5 animate-fade-up text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
            style={{ animationDelay: "320ms" }}
          >
            {t("languages")}
          </p>
        </div>

        <div
          className="relative mx-auto mt-12 max-w-5xl animate-fade-up sm:mt-16"
          style={{ animationDelay: "360ms" }}
        >
          <HeroPreview />
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-border/70 bg-card/50 backdrop-blur sm:mt-10">
          <div className="flex flex-col divide-y divide-border/60 sm:flex-row sm:divide-x sm:divide-y-0">
            <div className="flex items-center justify-center px-5 py-3 text-[11px] font-medium text-muted-foreground sm:justify-start">
              {t("audienceLabel")}
            </div>
            <div className="grid flex-1 grid-cols-2 divide-x divide-y divide-border/60 sm:grid-cols-4 sm:divide-y-0">
              {audience.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-center gap-2 px-3 py-3 text-xs font-medium text-foreground/80"
                  >
                    <Icon className="size-3.5 text-primary" />
                    {t(`audience.${item.key}`)}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
