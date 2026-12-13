export const courseCategories = [
  "programming",
  "web",
  "ai",
  "robotics",
  "languages",
  "math",
  "electronics",
] as const;

export type CourseCategory = (typeof courseCategories)[number];
export type CourseLevel = "beginner" | "intermediate" | "advanced";

export const courseLevels: readonly CourseLevel[] = ["beginner", "intermediate", "advanced"];

export type CourseIcon = "code" | "layout" | "brain" | "cpu" | "languages" | "sigma" | "circuit";

/**
 * Localized, presentation-ready course shape. Produced by `lib/courses.ts`
 * from the database so components never know which language columns exist.
 */
export interface CourseView {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: CourseCategory;
  level: CourseLevel;
  hours: number;
  lessonCount: number;
  isDemo: boolean;
  isPublished: boolean;
}

export interface LessonView {
  id: string;
  position: number;
  title: string;
  durationMin: number;
  completed: boolean;
}

export const courseCategoryStyle: Record<
  CourseCategory,
  { cover: string; tile: string; text: string }
> = {
  programming: {
    cover: "from-sky-500/[0.16] via-blue-500/[0.06] to-transparent",
    tile: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    text: "text-sky-600 dark:text-sky-400",
  },
  web: {
    cover: "from-violet-500/[0.16] via-purple-500/[0.06] to-transparent",
    tile: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    text: "text-violet-600 dark:text-violet-400",
  },
  ai: {
    cover: "from-indigo-500/[0.16] via-blue-500/[0.06] to-transparent",
    tile: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    text: "text-indigo-600 dark:text-indigo-400",
  },
  robotics: {
    cover: "from-emerald-500/[0.16] via-teal-500/[0.06] to-transparent",
    tile: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  languages: {
    cover: "from-amber-500/[0.16] via-orange-500/[0.06] to-transparent",
    tile: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    text: "text-amber-600 dark:text-amber-400",
  },
  math: {
    cover: "from-cyan-500/[0.16] via-sky-500/[0.06] to-transparent",
    tile: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    text: "text-cyan-600 dark:text-cyan-400",
  },
  electronics: {
    cover: "from-rose-500/[0.16] via-pink-500/[0.06] to-transparent",
    tile: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    text: "text-rose-600 dark:text-rose-400",
  },
};

export const courseCategoryIcon: Record<CourseCategory, CourseIcon> = {
  programming: "code",
  web: "layout",
  ai: "brain",
  robotics: "cpu",
  languages: "languages",
  math: "sigma",
  electronics: "circuit",
};
