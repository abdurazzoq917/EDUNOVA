import { ArrowRight, CircuitBoard, Cpu, Info, Wrench } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

const projectIcons = [CircuitBoard, Cpu];

export function RoboticsLab() {
  const t = useTranslations("robotics");
  const tCommon = useTranslations("common");
  const path = t.raw("path") as { title: string; description: string }[];
  const projects = ["line-follower", "rover"] as const;

  return (
    <section
      id="robotics"
      className="section-viewport relative overflow-hidden bg-navy-deep py-20 text-white sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-dark opacity-70" />
        <div className="absolute -left-32 top-0 size-[420px] rounded-full bg-blue-500/[0.12] blur-3xl" />
        <div className="absolute -right-24 bottom-0 size-[360px] rounded-full bg-cyan-400/[0.08] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
              {t("eyebrow")}
            </p>
            <h2 className="max-w-xl text-3xl leading-[1.12] text-white sm:text-4xl lg:text-[2.75rem]">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300">{t("description")}</p>

            <div className="mt-9">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {t("pathLabel")}
              </p>
              <ol className="mt-4 space-y-0">
                {path.map((step, index) => (
                  <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                    {index < path.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-white/20 to-white/5"
                      />
                    ) : null}
                    <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[11px] font-semibold text-blue-200">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-0.5">
                      <p className="text-sm font-semibold text-white">{step.title}</p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-slate-400">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild className="bg-white text-navy hover:bg-slate-100">
                <Link href="/academy?track=robotics">
                  {t("cta")}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <span className="flex items-center gap-2 text-[11px] text-slate-400">
                <Wrench className="size-3.5" />
                {t("demoNotice")}
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {t("projectsLabel")}
              </p>
              <Badge variant="inverse" className="text-[10px]">
                {tCommon("demo")}
              </Badge>
            </div>

            <div className="mt-4 space-y-3.5">
              {projects.map((project, index) => {
                const Icon = projectIcons[index] ?? CircuitBoard;
                const components = t.raw(`projects.${project}.components`) as string[];
                const level = t(`projects.${project}.level`);
                const steps = t(`projects.${project}.steps`);
                return (
                  <article
                    key={project}
                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-colors hover:border-white/20 hover:bg-white/[0.06]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-blue-400/10 blur-2xl"
                    />
                    <div className="flex items-start gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-blue-200">
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-[15px] font-semibold text-white">
                            {t(`projects.${project}.title`)}
                          </h3>
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[9px] font-medium text-slate-300">
                            {level}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-400">
                          {t(`projects.${project}.description`)}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-3">
                          <span className="text-[10px] font-medium text-slate-400">{steps}</span>
                          <span className="h-3 w-px bg-white/10" aria-hidden="true" />
                          <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                            {t("componentsLabel")}
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {components.map((component) => (
                              <span
                                key={component}
                                className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[9px] text-slate-300"
                              >
                                {component}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
              <Info className="mt-0.5 size-3.5 shrink-0 text-blue-300" />
              <p className="text-[11px] leading-relaxed text-slate-400">{t("demoNotice")}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
