"use client";

import * as React from "react";
import { Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { loginAction } from "@/actions/auth";
import { FormError } from "@/components/auth/form-error";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@/i18n/navigation";
import { initialFormState } from "@/lib/form";

interface LoginFormProps {
  next?: string;
}

export function LoginForm({ next }: LoginFormProps) {
  const t = useTranslations("auth.login");
  const [state, formAction, pending] = React.useActionState(loginAction, initialFormState);
  const [password, setPassword] = React.useState("");

  return (
    <div className="space-y-5">
      {state.status === "error" && state.message ? <FormError message={state.message} /> : null}

      <form action={formAction} noValidate className="space-y-4">
        <input type="hidden" name="next" value={next ?? ""} />

        <div className="space-y-1.5">
          <Label htmlFor="login-email">{t("email")}</Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
            <Input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              className="pl-9"
              defaultValue={state.values?.email ?? ""}
              aria-invalid={Boolean(state.fieldErrors?.email)}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="login-password">{t("password")}</Label>
            <Link
              href="/contact"
              className="text-[11px] font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {t("forgot")}
            </Link>
          </div>
          <PasswordField
            id="login-password"
            name="password"
            label=""
            autoComplete="current-password"
            value={password}
            onChange={setPassword}
            showLabel={t("show")}
            hideLabel={t("hide")}
            error={state.fieldErrors?.password}
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-[12.5px] text-muted-foreground">
          <input
            type="checkbox"
            name="remember"
            defaultChecked
            className="size-4 rounded border-input accent-primary"
          />
          {t("remember")}
        </label>

        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? t("submitting") : t("submit")}
        </Button>
      </form>

      <p className="text-center text-[12.5px] text-muted-foreground">
        {t("noAccount")}{" "}
        <Link href="/register" className="font-medium text-primary hover:underline">
          {t("createAccount")}
        </Link>
      </p>
    </div>
  );
}
