import { notFound } from "next/navigation";

/**
 * Catch-all inside the locale segment.
 *
 * Next.js otherwise falls back to its built-in 404 for unmatched URLs, which sits
 * outside the locale layout. Routing unknown paths through `notFound()` instead
 * renders the branded, translated 404 in `app/[locale]/not-found.tsx`.
 */
export default function CatchAllPage(): never {
  notFound();
}
