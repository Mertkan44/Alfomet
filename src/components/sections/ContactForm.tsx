"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const t = useTranslations();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("request failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-semibold text-brand-black">
          {t("form.name")}
          <input
            name="name"
            type="text"
            required
            className="border border-brand-gray-200 px-4 py-3 text-sm font-normal focus:border-brand-red focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-brand-black">
          {t("form.phone")}
          <input
            name="phone"
            type="tel"
            className="border border-brand-gray-200 px-4 py-3 text-sm font-normal focus:border-brand-red focus:outline-none"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm font-semibold text-brand-black">
        {t("form.email")}
        <input
          name="email"
          type="email"
          required
          className="border border-brand-gray-200 px-4 py-3 text-sm font-normal focus:border-brand-red focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-semibold text-brand-black">
        {t("form.message")}
        <textarea
          name="message"
          required
          rows={5}
          className="border border-brand-gray-200 px-4 py-3 text-sm font-normal focus:border-brand-red focus:outline-none"
        />
      </label>

      <Button
        type="submit"
        showArrow={false}
        className="self-start"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? t("cta.sending") : t("cta.send")}
      </Button>

      <div
        aria-live="polite"
        className={cn(
          "grid transition-all duration-300 ease-[var(--ease-smooth)]",
          status === "success" || status === "error"
            ? "grid-rows-[1fr] opacity-100 blur-0"
            : "grid-rows-[0fr] opacity-0 blur-[4px]",
        )}
      >
        <div className="overflow-hidden">
          {status === "success" && (
            <p className="pt-1 text-sm font-semibold text-green-700">
              {t("form.success")}
            </p>
          )}
          {status === "error" && (
            <p className="pt-1 text-sm font-semibold text-brand-red">
              {t("form.error")}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
