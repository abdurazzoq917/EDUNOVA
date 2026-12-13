import {
  BrainCircuit,
  CircuitBoard,
  Clock3,
  Code2,
  Cpu,
  Languages,
  LayoutTemplate,
  Layers,
  Sigma,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import {
  courseCategoryIcon,
  courseCategoryStyle,
  type CourseIcon,
  type CourseView,
} from "@/lib/academy";
import { cn } from "@/lib/utils";

const courseIcons: Record<CourseIcon, LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  brain: BrainCircuit,
  cpu: Cpu,
  languages: Languages,
  sigma: Sigma,
  circuit: CircuitBoard,
};

interface CourseCardProps {
  course: CourseView;
  className?: string;
}

export function CourseCard({ course, className }: CourseCardProps) {
  const t = useTranslations("academy");
  const Icon = courseIcons[courseCategoryIcon[course.category]];
  const style = courseCategoryStyle[course.category];

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-border/80 bg-card shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-elevated",
        className,
      )}
    >
      <Link
        href={`/academy/${course.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <div className={cn("relative h-32 overflow-hidden bg-gradient-to-br", style.cover)}>
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] [background-size:16px_16px]"
          />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="rounded-full border border-border/60 bg-background/70 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground backdrop-blur">
              {t(`levels.${course.level}`)}
            </span>
          </div>
          {course.isDemo ? (
            <div className="absolute right-4 top-4">
              <Badge variant="demo" className="bg-background/75 backdrop-blur">
                {t("demoBadge")}
              </Badge>
            </div>
          ) : null}
          <div
            className={cn(
              "absolute bottom-4 left-4 flex size-12 items-center justify-center rounded-xl border border-border/50 bg-background/75 shadow-sm backdrop-blur",
              style.tile,
            )}
          >
            <Icon className="size-6" />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-8 -right-6 size-24 rounded-full border border-border/40"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -right-2 size-14 rounded-full border border-border/40"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className={cn("text-[10px] font-semibold uppercase tracking-[0.12em]", style.text)}>
            {t(`categories.${course.category}`)}
          </p>
          <h3 className="mt-1.5 text-[15px] font-semibold leading-snug group-hover:text-primary">
            {course.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground">
            {course.summary}
          </p>
          <div className="mt-auto flex items-center gap-3 border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="size-3.5" />
              {t("lessons", { count: course.lessonCount })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-3.5" />
              {t("hours", { hours: course.hours })}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
