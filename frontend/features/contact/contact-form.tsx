"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [opened, setOpened] = React.useState(false);

  const schema = React.useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, t("validation.name")),
        email: z.string().trim().email(t("validation.email")),
        subject: z.string().trim().min(3, t("validation.subject")),
        message: z.string().trim().min(10, t("validation.message")),
      }),
    [t],
  );

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = (values: FormValues) => {
    const subject = encodeURIComponent(`[EDUNOVA] ${values.subject}`);
    const body = encodeURIComponent(
      `${values.message}\n\n—\n${values.name}\n${values.email}`,
    );
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="min-w-0 rounded-xl border border-border/80 bg-card p-5 shadow-card sm:p-7"
    >
      <h2 className="text-lg font-semibold">{t("title")}</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">{t("name")}</Label>
          <Input
            id="contact-name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          {errors.name ? <p className="text-xs text-destructive">{errors.name.message}</p> : null}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-email">{t("email")}</Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        <Label htmlFor="contact-subject">{t("subject")}</Label>
        <Input
          id="contact-subject"
          aria-invalid={Boolean(errors.subject)}
          {...register("subject")}
        />
        {errors.subject ? (
          <p className="text-xs text-destructive">{errors.subject.message}</p>
        ) : null}
      </div>

      <div className="mt-4 space-y-1.5">
        <Label htmlFor="contact-message">{t("message")}</Label>
        <Textarea
          id="contact-message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-xs text-destructive">{errors.message.message}</p>
        ) : null}
      </div>

      <Button type="submit" className="mt-5 w-full">
        <Send className="size-4" />
        {t("submit")}
      </Button>

      <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">{t("note")}</p>

      <div aria-live="polite">
        {opened ? (
          <p className="mt-3 flex items-start gap-2 rounded-lg border border-success/20 bg-success/[0.06] px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">
            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-success" />
            {t("success")}
          </p>
        ) : null}
      </div>
    </form>
  );
}
