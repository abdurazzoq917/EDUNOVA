export const siteConfig = {
  name: "EDUNOVA",
  tagline: "Learn smarter. Build your future.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@edunova.example",
  links: {
    telegram: "",
  },
} as const;
