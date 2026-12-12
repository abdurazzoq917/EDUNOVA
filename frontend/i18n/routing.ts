import { defineRouting } from "next-intl/routing";

export const locales = ["uz", "ru", "en"] as const;

export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "uz",
  localePrefix: "always",
  // Uzbek is the product default. The NEXT_LOCALE cookie is still respected,
  // so returning visitors keep their chosen language.
  localeDetection: true,
});
