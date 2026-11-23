"use client";

import { useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { Send } from "lucide-react";
import { saveLead } from "@/lib/supabase";
import { whatsappLeadUrl } from "@/lib/whatsapp";
import { enquiryBudgetOptions, enquiryServiceOptions } from "@/lib/data";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({
  dark = false,
  defaultService = "",
  submitLabel = "Get Free Consultation",
}: {
  dark?: boolean;
  defaultService?: string;
  submitLabel?: string;
}) {
  const pathname = usePathname();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    service: defaultService,
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    const digits = form.phone.replace(/\D/g, "");
    if (!/^\+?[\d\s().-]+$/.test(form.phone.trim()) || digits.length < 7 || digits.length > 15) {
      e.phone = "Enter a valid phone number with country code, e.g. +971 50 123 4567";
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email)) e.email = "Valid email required";
    return e;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      await saveLead({
        name: form.name,
        phone: form.phone,
        email: form.email,
        company: form.company || undefined,
        service: form.service || undefined,
        budget: form.budget || undefined,
        message: form.message || undefined,
        source: `versa-digital:${pathname}`,
      });
      setStatus("success");
    } catch {
      // Never lose the enquiry: fall back to a WhatsApp hand-off with the details pre-filled.
      setStatus("error");
    }
  }

  const waLink = whatsappLeadUrl({ ...form, page: pathname });

  const fieldClass = dark
    ? "w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-violet-light focus:outline-none"
    : "w-full rounded-lg border border-text-dark/15 bg-white px-4 py-2.5 text-sm text-text-dark placeholder:text-text-muted/60 focus:border-violet focus:outline-none";
  const labelClass = dark ? "mb-1.5 block text-xs font-semibold text-white/80" : "mb-1.5 block text-xs font-semibold text-text-dark";

  if (status === "success" || status === "error") {
    const ok = status === "success";
    return (
      <div className={dark ? "rounded-2xl border border-violet-light/30 bg-violet/10 p-8 text-center" : "rounded-2xl border border-violet/20 bg-violet-pale p-8 text-center"}>
        <p className={dark ? "font-heading text-lg font-bold text-white" : "font-heading text-lg font-bold text-text-dark"}>
          {ok ? "Thank you — enquiry received." : "One more step to reach us."}
        </p>
        <p className={dark ? "mt-2 text-sm text-white/70" : "mt-2 text-sm text-text-muted"}>
          {ok
            ? "A senior consultant will reply within one working day. For a faster response, send the same details on WhatsApp."
            : "Our form could not be delivered just now. Tap below to send your details on WhatsApp — nothing to retype."}
        </p>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
        >
          Send on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Full name</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            autoComplete="name"
            className={fieldClass}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label className={labelClass}>Phone / WhatsApp</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+971 50 123 4567"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Email Address</label>
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            type="email"
            autoComplete="email"
            className={fieldClass}
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>
        <div>
          <label className={labelClass}>Company (optional)</label>
          <input
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Your business name"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>What do you need?</label>
          <select
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={fieldClass}
          >
            <option value="">Select a service</option>
            {enquiryServiceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Budget (optional)</label>
          <select
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className={fieldClass}
          >
            <option value="">Select a range</option>
            {enquiryBudgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Message (optional)</label>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="A few lines on your project, timeline or the problem to solve"
          className={fieldClass}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-violet py-3.5 text-sm font-bold text-white transition-colors hover:bg-violet-light disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : submitLabel}
        {status !== "loading" && <Send className="size-4" />}
      </button>
      <p className={dark ? "text-center text-xs text-white/50" : "text-center text-xs text-text-muted"}>
        Reply within one working day · NDA on request · No spam
      </p>
    </form>
  );
}
