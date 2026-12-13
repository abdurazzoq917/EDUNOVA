"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { authenticate, createSession, destroySession } from "@/lib/auth";
import { ensureSeeded, getDb } from "@/lib/db";
import { formString, safeNext, type FormState } from "@/lib/form";
import { hashPassword } from "@/lib/password";
import { consume } from "@/lib/rate-limit";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function requestKey(prefix: string): Promise<string> {
  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for")?.split(",")[0]?.trim();
  return `${prefix}:${forwarded || "local"}`;
}

export async function registerAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "auth" });

  const name = formString(formData, "name");
  const email = formString(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const role = String(formData.get("role") ?? "student");
  const acceptedTerms = formData.get("terms") === "on";

  const fieldErrors: Record<string, string> = {};
  const values = { name, email, role };

  if (name.length < 2 || name.length > 80) fieldErrors.name = t("validation.name");
  if (!EMAIL_PATTERN.test(email)) fieldErrors.email = t("validation.email");
  if (password.length < 8) fieldErrors.password = t("validation.password");
  if (password.length > 200) fieldErrors.password = t("validation.passwordTooLong");
  if (confirm !== password) fieldErrors.confirm = t("validation.confirm");
  if (role !== "student" && role !== "teacher") fieldErrors.role = t("validation.role");
  if (!acceptedTerms) fieldErrors.terms = t("validation.terms");

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, values };
  }

  const rate = consume(await requestKey("register"), 10, 60 * 60 * 1000);
  if (!rate.allowed) {
    return { status: "error", message: t("errors.rateLimited"), values };
  }

  await ensureSeeded();
  const db = getDb();
  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email) as
    | { id: string }
    | undefined;

  if (existing) {
    return { status: "error", fieldErrors: { email: t("errors.emailTaken") }, values };
  }

  const userId = randomUUID();
  const passwordHash = await hashPassword(password);

  try {
    db.prepare(
      `INSERT INTO users (id, email, password_hash, name, role, locale, email_verified, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 0, ?)`,
    ).run(userId, email, passwordHash, name, role, locale, new Date().toISOString());
  } catch {
    return { status: "error", fieldErrors: { email: t("errors.emailTaken") }, values };
  }

  await createSession(userId, true);
  redirect(`/${locale}/dashboard`);
}

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "auth" });

  const email = formString(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const remember = formData.get("remember") === "on";
  const next = safeNext(formData.get("next"), `/${locale}/dashboard`);

  if (!EMAIL_PATTERN.test(email) || password.length === 0) {
    return { status: "error", message: t("errors.invalidCredentials"), values: { email } };
  }

  const rate = consume(`${await requestKey("login")}:${email}`, 8, 15 * 60 * 1000);
  if (!rate.allowed) {
    return { status: "error", message: t("errors.rateLimited"), values: { email } };
  }

  const user = await authenticate(email, password);
  if (!user) {
    return { status: "error", message: t("errors.invalidCredentials"), values: { email } };
  }

  await createSession(user.id, remember);
  redirect(next);
}

export async function logoutAction(): Promise<void> {
  const locale = await getLocale();
  await destroySession();
  redirect(`/${locale}`);
}
