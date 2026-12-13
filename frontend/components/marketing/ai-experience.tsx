"use client";

import * as React from "react";
import {
  CalendarDays,
  Check,
  ChevronRight,
  Code2,
  Info,
  Lightbulb,
  ListChecks,
  Lock,
  MessageSquareText,
  Send,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TabKey = "tutor" | "quiz" | "plan" | "explainer";

const tabs: { key: TabKey; icon: LucideIcon }[] = [
  { key: "tutor", icon: MessageSquareText },
  { key: "quiz", icon: ListChecks },
  { key: "plan", icon: CalendarDays },
  { key: "explainer", icon: Code2 },
];

const optionLetters = ["A", "B", "C", "D"];

function renderInlineCode(text: string) {
  return text.split(/`([^`]+)`/g).map((part, index) =>
    index % 2 === 1 ? (
      <code
        key={`${part}-${index}`}
        className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em] text-foreground"
      >
        {part}
      </code>
    ) : (
      <React.Fragment key={`${part}-${index}`}>{part}</React.Fragment>
    ),
  );
}

export function AiExperience() {
  const t = useTranslations("ai");
  const [active, setActive] = React.useState<TabKey>("tutor");

  const tutorSteps = t.raw("panel.tutor.steps") as string[];
  const quizOptions = t.raw("panel.quiz.options") as string[];
  const planItems = t.raw("panel.plan.items") as { day: string; title: string; meta: string }[];
  const explainerPoints = t.raw("panel.explainer.points") as string[];

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowRight" && event.key !== "ArrowUp" && event.key !== "ArrowLeft") {
      return;
    }
    event.preventDefault();
    const currentIndex = tabs.findIndex((tab) => tab.key === active);
    const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
    setActive(tabs[nextIndex]!.key);
  };

  return (
    <section id="ai" className="section-viewport overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] lg:gap-16">
          <div>
            <SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

            <div className="mt-8 space-y-1.5" role="tablist" aria-label={t("eyebrow")}>
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.key === active;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    id={`ai-tab-${tab.key}`}
                    aria-selected={isActive}
                    aria-controls="ai-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(tab.key)}
                    onKeyDown={onTabKeyDown}
                    className={cn(
                      "group flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-200 sm:px-4",
                      isActive
                        ? "border-primary/20 bg-primary/[0.05] shadow-sm"
                        : "border-transparent hover:border-border/80 hover:bg-card/70",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        isActive
                          ? "border-primary/20 bg-primary text-primary-foreground"
                          : "border-border/70 bg-muted/60 text-muted-foreground group-hover:text-foreground",
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="text-sm font-semibold">{t(`tabs.${tab.key}.label`)}</span>
                        {isActive ? (
                          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                        ) : null}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted-foreground">
                        {t(`tabs.${tab.key}.description`)}
                      </span>
                    </span>
                    <ChevronRight
                      className={cn(
                        "mt-2 size-3.5 shrink-0 transition-transform",
                        isActive
                          ? "translate-x-0 text-primary"
                          : "-translate-x-1 text-muted-foreground/40 group-hover:translate-x-0",
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 size-3.5 shrink-0" />
              {t("disclaimer")}
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-primary/[0.05] blur-2xl sm:-inset-6"
            />
            <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-elevated">
              <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-muted/30 px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                    <Sparkles className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">{t("panel.assistant")}</p>
                    <p className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                      <span className="size-1.5 rounded-full bg-success" />
                      {t(`tabs.${active}.label`)}
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className="shrink-0 bg-background/60 text-[10px]">
                  {t("badge")}
                </Badge>
              </div>

              <div
                id="ai-panel"
                role="tabpanel"
                aria-labelledby={`ai-tab-${active}`}
                className="min-h-[400px] p-4 sm:min-h-[420px] sm:p-5"
              >
                {active === "tutor" ? (
                  <div className="animate-fade-in space-y-4">
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2.5 text-[13px] leading-relaxed text-primary-foreground shadow-sm">
                        {t("panel.tutor.question")}
                      </div>
                    </div>
                    <div className="flex gap-2.5">
                      <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Sparkles className="size-3.5" />
                      </span>
                      <div className="min-w-0 max-w-[92%] space-y-2.5 rounded-2xl rounded-tl-md border border-border/70 bg-muted/30 px-3.5 py-3">
                        <p className="text-[13px] font-semibold">{t("panel.tutor.answerTitle")}</p>
                        <ol className="space-y-2">
                          {tutorSteps.map((step, index) => (
                            <li
                              key={step}
                              className="flex gap-2.5 text-[12.5px] leading-relaxed text-muted-foreground"
                            >
                              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-background text-[9px] font-semibold text-foreground ring-1 ring-border">
                                {index + 1}
                              </span>
                              <span>{renderInlineCode(step)}</span>
                            </li>
                          ))}
                        </ol>
                        <div className="flex gap-2 rounded-lg border border-amber-500/20 bg-amber-500/[0.07] p-2.5">
                          <Lightbulb className="mt-0.5 size-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                          <p className="text-[11.5px] leading-relaxed text-muted-foreground">
                            {t("panel.tutor.note")}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-border/70 bg-background px-3 py-2.5">
                      <p className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
                        {t("placeholder")}
                      </p>
                      <span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                        <Send className="size-3" />
                      </span>
                    </div>
                  </div>
                ) : null}

                {active === "quiz" ? (
                  <div className="animate-fade-in">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[13px] font-semibold">{t("panel.quiz.title")}</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">{t("panel.quiz.meta")}</p>
                      </div>
                      <span className="rounded-full border border-border/70 bg-muted/40 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
                        {t("panel.assistant")}
                      </span>
                    </div>
                    <div className="mt-4 rounded-xl border border-border/70 bg-muted/20 p-3.5">
                      <p className="text-[13px] font-medium leading-relaxed">{t("panel.quiz.question")}</p>
                      <div className="mt-3 space-y-1.5" role="radiogroup" aria-label={t("panel.quiz.title")}>
                        {quizOptions.map((option, index) => (
                          <div
                            key={option}
                            className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-background px-3 py-2.5"
                          >
                            <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-border text-[9px] font-semibold text-muted-foreground">
                              {optionLetters[index]}
                            </span>
                            <span className="text-[12.5px]">{option}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground">
                      <Lock className="mt-0.5 size-3 shrink-0" />
                      {t("panel.quiz.footer")}
                    </div>
                  </div>
                ) : null}

                {active === "plan" ? (
                  <div className="animate-fade-in">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[13px] font-semibold">{t("panel.plan.title")}</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">{t("panel.plan.meta")}</p>
                      </div>
                      <span className="flex size-8 items-center justify-center rounded-lg border border-primary/15 bg-primary/[0.07] text-primary">
                        <CalendarDays className="size-4" />
                      </span>
                    </div>
                    <div className="mt-4 space-y-2">
                      {planItems.map((item) => (
                        <div
                          key={item.day}
                          className="flex items-center gap-3 rounded-lg border border-border/70 bg-background px-3 py-2.5"
                        >
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
                            {item.day}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[12px] font-medium">{item.title}</span>
                            <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
                              {item.meta}
                            </span>
                          </span>
                          <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-border" />
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
                      <Check className="size-3 text-success" />
                      {t("panel.plan.footer")}
                    </div>
                  </div>
                ) : null}

                {active === "explainer" ? (
                  <div className="animate-fade-in">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[13px] font-semibold">{t("panel.explainer.title")}</p>
                      <Badge variant="outline" className="bg-background/60 text-[9px]">
                        Python
                      </Badge>
                    </div>
                    <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-[#0B1220] shadow-inner">
                      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                        <span className="font-mono text-[10px] text-slate-400">
                          {t("panel.explainer.codeTitle")}
                        </span>
                        <span className="flex gap-1" aria-hidden="true">
                          <span className="size-1.5 rounded-full bg-slate-600" />
                          <span className="size-1.5 rounded-full bg-slate-600" />
                          <span className="size-1.5 rounded-full bg-slate-600" />
                        </span>
                      </div>
                      <pre className="overflow-x-auto p-3.5 font-mono text-[11.5px] leading-relaxed text-slate-300">
                        <code>
                          <span className="text-violet-300">def</span>{" "}
                          <span className="text-blue-300">greet</span>(name:{" "}
                          <span className="text-emerald-300">str</span>) -&gt;{" "}
                          <span className="text-emerald-300">str</span>:{"\n"}
                          {"    "}
                          <span className="text-violet-300">return</span> f
                          <span className="text-amber-300">&quot;Salom, {"{name}"}!&quot;</span>
                          {"\n\n"}
                          <span className="text-slate-400"># greet(&quot;Aziza&quot;) → Salom, Aziza!</span>
                        </code>
                      </pre>
                    </div>
                    <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
                      {renderInlineCode(t("panel.explainer.body"))}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {explainerPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-[11.5px] leading-relaxed text-muted-foreground"
                        >
                          <Check className="mt-0.5 size-3 shrink-0 text-success" />
                          <span>{renderInlineCode(point)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
