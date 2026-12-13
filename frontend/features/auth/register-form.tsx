"use client";

import * as React from "react";
import { Mail, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { registerAction } from "@/actions/auth";
import { FormError } from "@/components/auth/form-error";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@/i18n/navigation";
import { initialFormState } from "@/lib/form";
import { scorePassword } from "@/lib/password-strength";
import { cn } from "@/lib/utils";

const roles = ["student", "teacher"] as const;
type Role = (typeof roles)[number];

const strengthColors = [
  "bg-muted",
  "bg-destructive",
  "bg-amber-500",
  "bg-primary",
  "bg-emerald-500",
] as const;

export function RegisterForm() {
  const t = useTranslations("auth.register");
  const [state, formAction, pending] = React.useActionState(registerAction, initialFormState);
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [role, setRole] = React.useState<Role>(
    state.values?.role === "teacher" ? "teacher" : "student",
  );

  const score = scorePassword(password);
  const strengthLabels = [
    "",
    t("strength.weak"),
    t("strength.fair"),
    t("strength.good"),
    t("strength.strong"),
  ] as const;

  const errors = state.fieldErrors ?? {};

  return (
    <div className="space-y-5">
      {state.status === "error" && state.message ? <FormError message={state.message} /> : null}

      <form action={formAction} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="register-name">{t("name")}</Label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
            <Input
              id="register-name"
              name="name"
              autoComplete="name"
              placeholder="Aziza Karimova"
              className="pl-9"
              defaultValue={state.values?.name ?? ""}
              aria-invalid={Boolean(errors.name)}
            />
          </div>
          {errors.name ? <p className="text-xs text-destructive">{errors.name}</p> : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="register-email">{t("email")}</Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
            <Input
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              className="pl-9"
              defaultValue={state.values?.email ?? ""}
              aria-invalid={Boolean(errors.email)}
            />
          </div>
          {errors.email ? <p className="text-xs text-destructive">{errors.email}</p> : null}
        </div>

        <div>
          <PasswordField
            id="register-password"
            name="password"
            label={t("password")}
            autoComplete="new-password"
            value={password}
            onChange={setPassword}
            showLabel={t("show")}
            hideLabel={t("hide")}
            error={errors.password}
            hint={t("passwordHint")}
          />
          {password.length > 0 ? (
            <div className="mt-2 space-y-1">
              <div className="flex gap-1" aria-hidden="true">
                {[1, 2, 3, 4].map((step) => (
                  <span
                    key={step}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors",
                      score >= step ? strengthColors[score] : "bg-muted",
                    )}
                  />
                ))}
              </div>
              <p aria-live="polite" className="text-[11px] text-muted-foreground">
                {t("strengthLabel")}: {strengthLabels[score]}
              </p>
            </div>
          ) : null}
        </div>

        <PasswordField
          id="register-confirm"
          name="confirm"
          label={t("confirm")}
          autoComplete="new-password"
          value={confirm}
          onChange={setConfirm}
          showLabel={t("show")}
          hideLabel={t("hide")}
          error={errors.confirm}
          hint={t("confirmHint")}
        />

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium leading-none">{t("role")}</legend>
          <input type="hidden" name="role" value={role} />
          <div className="grid grid-cols-2 gap-2">
            {roles.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRole(value)}
                aria-pressed={role === value}
                className={cn(
                  "flex h-10 items-center justify-center gap-2 rounded-lg border text-[12.5px] font-medium transition-colors",
                  role === value
                    ? "border-primary/30 bg-primary/[0.08] text-primary"
                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                {value === "student" ? t("roleStudent") : t("roleTeacher")}
              </button>
            ))}
          </div>
          {errors.role ? <p className="text-xs text-destructive">{errors.role}</p> : null}
        </fieldset>

        <div className="space-y-1.5">
          <label className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-relaxed text-muted-foreground">
            <input
              type="checkbox"
              name="terms"
              className="mt-0.5 size-4 shrink-0 rounded border-input accent-primary"
              aria-invalid={Boolean(errors.terms)}
            />
            <span>
              {t("terms")}{" "}
              <Link href="/privacy" className="text-primary hover:underline">
                {t("privacy")}
              </Link>{" "}
              {t("and")}{" "}
              <Link href="/terms" className="text-primary hover:underline">
                {t("termsLink")}
              </Link>
            </span>
          </label>
          {errors.terms ? <p className="text-xs text-destructive">{errors.terms}</p> : null}
        </div>

        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? t("submitting") : t("submit")}
        </Button>
      </form>

      <p className="text-center text-[12.5px] text-muted-foreground">
        {t("hasAccount")}{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          {t("signIn")}
        </Link>
      </p>
    </div>
  );
}
