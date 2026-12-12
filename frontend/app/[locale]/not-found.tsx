import { ArrowLeft, Compass } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default async function LocaleNotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" className="flex flex-1 flex-col">
        <section className="relative flex-1 overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-grid mask-radial-fade opacity-50" />
            <div className="absolute left-1/2 top-0 h-64 w-[28rem] -translate-x-1/2 rounded-full bg-primary/[0.08] blur-3xl" />
          </div>
          <Container className="relative flex min-h-[60dvh] flex-col items-center justify-center py-20 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-border/80 bg-card text-primary shadow-card">
              <Compass className="size-6" />
            </div>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              404
            </p>
            <h1 className="mt-2 max-w-lg text-3xl leading-tight tracking-tight sm:text-4xl">
              {t("title")}
            </h1>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
            <Button asChild size="lg" className="mt-7">
              <Link href="/">
                <ArrowLeft className="size-4" />
                {t("cta")}
              </Link>
            </Button>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
