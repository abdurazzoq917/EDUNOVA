import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";

const routes = [
  "",
  "/about",
  "/academy",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/login",
  "/register",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");

  return routing.locales.flatMap((locale) =>
    routes.map((route) => {
      const path = `/${locale}${route}`;
      return {
        url: `${base}${path}`,
        lastModified: new Date("2026-12-13"),
        changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
        priority: route === "" ? 1 : route === "/academy" ? 0.8 : 0.6,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((item) => [item, `${base}/${item}${route}`]),
          ),
        },
      };
    }),
  );
}
