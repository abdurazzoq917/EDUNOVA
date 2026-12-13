import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { PROTECTED_SEGMENTS, SESSION_COOKIE } from "./lib/auth-cookie";

const intl = createMiddleware(routing);

/**
 * Edge-safe auth gate.
 *
 * Middleware cannot query SQLite (no Node built-ins on the Edge runtime), so it
 * only checks that a session cookie exists. The real, database-backed check
 * runs in `lib/auth.ts` inside the protected layout, so a forged cookie still
 * cannot open a dashboard.
 */
export default function middleware(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const first = segments[0];
  const hasLocale = (routing.locales as readonly string[]).includes(first ?? "");
  const locale = hasLocale ? first : routing.defaultLocale;
  const rest = hasLocale ? segments.slice(1) : segments;

  if (
    (PROTECTED_SEGMENTS as readonly string[]).includes(rest[0] ?? "") &&
    !request.cookies.get(SESSION_COOKIE)
  ) {
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/login`;
    url.search = `?next=${encodeURIComponent(request.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  }

  return intl(request);
}

export const config = {
  // Match all paths except API routes, Next internals and static files.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
