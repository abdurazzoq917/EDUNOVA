import { AlertTriangle } from "lucide-react";
import { Container } from "@/components/layout/container";

interface LegalSection {
  title: string;
  body: string;
}

interface LegalDocumentProps {
  intro: string;
  updated: string;
  draft: string;
  sections: LegalSection[];
}

export function LegalDocument({ intro, updated, draft, sections }: LegalDocumentProps) {
  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          {updated}
        </p>

        <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3">
          <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="text-[11.5px] leading-relaxed text-muted-foreground">{draft}</p>
        </div>

        <p className="mt-6 text-[14px] leading-relaxed text-muted-foreground">{intro}</p>

        <div className="mt-8 divide-y divide-border/70 rounded-xl border border-border/80 bg-card px-5 shadow-card sm:px-7">
          {sections.map((section, index) => (
            <section key={section.title} className="py-6 first:pt-7 last:pb-7">
              <div className="flex items-baseline gap-3">
                <span className="text-[10px] font-semibold tabular-nums tracking-wider text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-[15px] font-semibold">{section.title}</h2>
              </div>
              <p className="mt-2 pl-7 text-[13px] leading-relaxed text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </Container>
  );
}
