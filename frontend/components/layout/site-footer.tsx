import { Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { Brand } from "@/components/brand/brand";
import { Container } from "@/components/layout/container";
import { LocaleSwitcher } from "@/components/shared/locale-switcher";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site";

const platformLinks = [
  { key: "features", href: "/#features" },
  { key: "ai", href: "/#ai" },
  { key: "academy", href: "/academy" },
  { key: "robotics", href: "/#robotics" },
] as const;

const companyLinks = [
  { key: "about", href: "/about" },
  { key: "faq", href: "/faq" },
  { key: "contact", href: "/contact" },
] as const;

const legalLinks = [
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
] as const;

export function SiteFooter() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70 bg-muted/30">
      <Container className="py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label="EDUNOVA — home" className="inline-flex">
              <Brand markClassName="size-9" />
            </Link>
            <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">{t("tagline")}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <LocaleSwitcher variant="footer" align="start" />
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-background/60 px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="size-3.5" />
                {siteConfig.contactEmail}
              </a>
            </div>
          </div>

          <nav aria-label={t("platform")}>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground">
              {t("platform")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {platformLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t(`links.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("company")}>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground">
              {t("company")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t(`links.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("legal")}>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground">
              {t("legal")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t(`links.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-3 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t("rights", { year })}</p>
          <p className="flex items-center gap-2">
            <span className="size-1 rounded-full bg-success" aria-hidden="true" />
            {t("builtNote")}
          </p>
        </div>
      </Container>
    </footer>
  );
}
