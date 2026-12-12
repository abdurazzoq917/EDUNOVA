import { ArrowRight, Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";

export function AuthNotConfigured() {
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");

  return (
    <div
      role="status"
      className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
          <Info className="size-4" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[13px] font-semibold">{t("notConfigured.title")}</p>
            <Badge variant="demo" className="text-[9px]">
              {tCommon("preview")}
            </Badge>
          </div>
          <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
            {t("notConfigured.body")}
          </p>
          <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-amber-700/80 dark:text-amber-400/80">
            {t("notConfigured.phase")}
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-primary hover:underline"
          >
            {t("notConfigured.contact")}
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
