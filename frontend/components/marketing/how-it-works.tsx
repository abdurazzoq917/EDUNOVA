import { BookOpenCheck, Compass, TrendingUp, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";

const stepIcons = [UserPlus, Compass, BookOpenCheck, TrendingUp];

export function HowItWorks() {
  const t = useTranslations("how");
  const steps = t.raw("steps") as { title: string; description: string }[];

  return (
    <section className="section-viewport border-t border-border/60 py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute left-[12%] right-[12%] top-7 hidden border-t border-dashed border-border lg:block"
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = stepIcons[index] ?? Compass;
              return (
                <div key={step.title} className="relative">
                  <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                    <div className="relative z-10 flex size-14 items-center justify-center rounded-xl border border-border/80 bg-card text-primary shadow-card">
                      <Icon className="size-5" />
                      <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-[9px] font-semibold text-primary-foreground">
                        {index + 1}
                      </span>
                    </div>
                    <div className="lg:mt-5">
                      <h3 className="text-[15px] font-semibold">{step.title}</h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground lg:max-w-[15rem]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
