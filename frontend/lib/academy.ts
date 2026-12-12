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
export type CourseIcon = "code" | "layout" | "brain" | "cpu" | "languages" | "sigma" | "braces" | "circuit";

export interface AcademyCourse {
  id: string;
  category: CourseCategory;
  level: CourseLevel;
  lessons: number;
  hours: number;
  icon: CourseIcon;
}

/**
 * Demo curriculum metadata only. Titles and summaries live in the locale files
 * so every course is translated. This content is illustrative and must stay
 * clearly labelled until verified curricula are published.
 */
export const academyCourses: AcademyCourse[] = [
  { id: "python-basics", category: "programming", level: "beginner", lessons: 24, hours: 12, icon: "code" },
  { id: "web-foundations", category: "web", level: "beginner", lessons: 18, hours: 9, icon: "layout" },
  { id: "ai-foundations", category: "ai", level: "intermediate", lessons: 16, hours: 10, icon: "brain" },
  { id: "arduino-starter", category: "robotics", level: "beginner", lessons: 14, hours: 8, icon: "cpu" },
  { id: "english-communication", category: "languages", level: "intermediate", lessons: 20, hours: 10, icon: "languages" },
  { id: "math-logic", category: "math", level: "intermediate", lessons: 22, hours: 11, icon: "sigma" },
  { id: "javascript-path", category: "programming", level: "intermediate", lessons: 20, hours: 12, icon: "braces" },
  { id: "electronics-lab", category: "electronics", level: "beginner", lessons: 12, hours: 7, icon: "circuit" },
];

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
