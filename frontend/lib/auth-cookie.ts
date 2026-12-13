/**
 * Shared session cookie name.
 *
 * Kept in its own module with no server-only imports so middleware (Edge
 * runtime) can read it without pulling in `node:sqlite` or `node:crypto`.
 */
export const SESSION_COOKIE = "edunova_session";

/** Paths (below the locale segment) that require a session. */
export const PROTECTED_SEGMENTS = ["dashboard", "admin"] as const;
