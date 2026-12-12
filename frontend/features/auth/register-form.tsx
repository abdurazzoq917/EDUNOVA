"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AuthNotConfigured } from "@/components/auth/auth-not-configured";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const roles = ["student", "teacher"] as const;
type Role = (typeof roles)[number];

export function RegisterForm() {
  const t = useTranslations("auth.register");
  const tValidation = useTranslations("auth.validation");
  const tAuth = useTranslations("auth");
  const [showPassword, setShowPassword] = React.useState(false);
  const [role, setRole] = React.useState<Role>("student");
  const [notice, setNotice] = React.useState(false);

  const schema = React.useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, tValidation("name")),
        email: z.string().trim().email(tValidation("email")),
        password: z.string().min(8, tValidation("password")),
        terms: z.boolean().refine((value) => value, tValidation("terms")),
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
    defaultValues: { name: "", email: "", password: "", terms: false },
  });

  const onSubmit = async () => {
    // Accounts are not created in this phase; the UI says so instead of faking success.
    await new Promise((resolve) => setTimeout(resolve, 250));
    setNotice(true);
  };

  return (
    <div className="space-y-5">
      {notice ? <AuthNotConfigured /> : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="register-name">{t("name")}</Label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
            <Input
              id="register-name"
              autoComplete="name"
              placeholder="Aziza Karimova"
              className="pl-9"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
          </div>
          {errors.name ? <p className="text-xs text-destructive">{errors.name.message}</p> : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="register-email">{t("email")}</Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="register-password">{t("password")}</Label>
          <div className="relative">
            <Input
              id="register-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••"
              className="pr-10"
              aria-invalid={Boolean(errors.password)}
              aria-describedby="register-password-hint"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? tAuth("login.hide") : tAuth("login.show")}
              aria-pressed={showPassword}
              className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {errors.password ? (
            <p className="text-xs text-destructive">{errors.password.message}</p>
          ) : (
            <p id="register-password-hint" className="text-[11px] text-muted-foreground">
              {t("passwordHint")}
            </p>
          )}
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium leading-none">{t("role")}</legend>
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
        </fieldset>

        <div className="space-y-1.5">
          <label className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-relaxed text-muted-foreground">
            <input
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 rounded border-input accent-primary"
              aria-invalid={Boolean(errors.terms)}
              {...register("terms")}
            />
            <span>
              {t("terms")}{" "}
              <Link href="/privacy" className="text-primary hover:underline">
                Privacy
              </Link>{" "}
              ·{" "}
              <Link href="/terms" className="text-primary hover:underline">
                Terms
              </Link>
            </span>
          </label>
          {errors.terms ? <p className="text-xs text-destructive">{errors.terms.message}</p> : null}
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {t("submit")}
        </Button>
      </form>

      <p className="text-center text-[12.5px] text-muted-foreground">
        {t("hasAccount")}{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          {t("signIn")}
        </Link>
      </p>

      <p className="rounded-lg border border-border/70 bg-muted/40 px-3 py-2.5 text-center text-[11px] leading-relaxed text-muted-foreground">
        {tAuth("demoNote")}
      </p>
    </div>
  );
}
