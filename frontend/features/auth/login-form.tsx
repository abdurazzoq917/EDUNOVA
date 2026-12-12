"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AuthNotConfigured } from "@/components/auth/auth-not-configured";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@/i18n/navigation";

export function LoginForm() {
  const t = useTranslations("auth.login");
  const tValidation = useTranslations("auth.validation");
  const tAuth = useTranslations("auth");
  const [showPassword, setShowPassword] = React.useState(false);
  const [notice, setNotice] = React.useState(false);

  const schema = React.useMemo(
    () =>
      z.object({
        email: z.string().trim().email(tValidation("email")),
        password: z.string().min(8, tValidation("password")),
        remember: z.boolean().optional(),
      }),
    [tValidation],
  );

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: true },
  });

  const onSubmit = async () => {
    // No auth provider is connected in this phase. We validate locally and
    // then explain honestly that sign-in is not wired up yet.
    await new Promise((resolve) => setTimeout(resolve, 250));
    setNotice(true);
  };

  return (
    <div className="space-y-5">
      {notice ? <AuthNotConfigured /> : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="login-email">{t("email")}</Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              className="pl-9"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
          </div>
          {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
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
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              className="px-9"
              aria-invalid={Boolean(errors.password)}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? t("hide") : t("show")}
              aria-pressed={showPassword}
              className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {errors.password ? (
            <p className="text-xs text-destructive">{errors.password.message}</p>
          ) : null}
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-[12.5px] text-muted-foreground">
          <input
            type="checkbox"
            className="size-4 rounded border-input accent-primary"
            {...register("remember")}
          />
          {t("remember")}
        </label>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {t("submit")}
        </Button>
      </form>

      <p className="text-center text-[12.5px] text-muted-foreground">
        {t("noAccount")}{" "}
        <Link href="/register" className="font-medium text-primary hover:underline">
          {t("createAccount")}
        </Link>
      </p>

      <p className="rounded-lg border border-border/70 bg-muted/40 px-3 py-2.5 text-center text-[11px] leading-relaxed text-muted-foreground">
        {tAuth("demoNote")}
      </p>
    </div>
  );
}
