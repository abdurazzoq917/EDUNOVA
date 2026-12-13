import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { LogoMark } from "@/components/brand/brand";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function FinalCta() {
  const t = useTranslations("cta");

  return (
    <section className="section-viewport relative pb-20 pt-4 sm:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] bg-navy-deep px-6 py-12 text-center shadow-elevated sm:px-12 sm:py-16 lg:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-grid-dark opacity-60" />
            <div className="absolute left-1/2 top-0 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-blue-500/[0.16] blur-3xl" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 rotate-12 opacity-[0.07]"
          >
            <LogoMark className="size-48" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-10 -rotate-12 opacity-[0.05]"
          >
            <LogoMark className="size-40" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-300">
              EDUNOVA
            </p>
            <h2 className="mt-3 text-3xl leading-[1.12] text-white sm:text-4xl lg:text-[2.75rem]">
              {t("title")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300">
              {t("description")}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full bg-white text-navy hover:bg-slate-100 sm:w-auto">
                <Link href="/register">
                  {t("primary")}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white/20 bg-white/[0.04] text-white hover:border-white/30 hover:bg-white/[0.08] hover:text-white sm:w-auto"
              >
                <Link href="/contact">{t("secondary")}</Link>
              </Button>
            </div>
            <p className="mt-5 text-[11px] text-slate-400">{t("note")}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
