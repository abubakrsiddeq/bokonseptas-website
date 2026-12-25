"use client";

import { useRef, useState } from "react";
import { Check, Send } from "@/components/icons";
import { trackEvent } from "@/lib/analytics";

// Messages are the same as the Elementor form on the WordPress site.
const MSG = {
  success: "Skjemaet ble sendt vellykket.",
  error: "Det oppstod en feil.",
  required: "Dette feltet er påkrevd.",
  invalid: "Der's noe galt. Skjemaet er ugyldig.",
};

type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

const ENDPOINT = "/api/contact.php";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [startedAt] = useState(() => Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    for (const key of ["name", "email", "phone", "message"] as const) {
      if (!String(fd.get(key) ?? "").trim()) e[key] = MSG.required;
    }
    const email = String(fd.get("email") ?? "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = MSG.invalid;
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }
    fd.set("elapsed", String(Date.now() - startedAt));
    fd.set("page_url", window.location.href);
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (res.ok && data?.ok) {
        setStatus("success");
        form.reset();
        // Counted only if the visitor allowed statistics; no form content is sent
        trackEvent("generate_lead", { form_name: "kontakt" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const field =
    "peer w-full rounded-xl border border-nordic-border bg-nordic-alabaster px-4 py-3.5 text-[15px] text-nordic-ink transition placeholder:text-nordic-muted/60 focus:border-nordic-teal focus:bg-white focus:shadow-[0_0_0_4px_rgb(47_128_126/0.12)] focus:outline-none aria-invalid:border-[#c0392b]";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="Navn" name="name" error={errors.name} className="sm:col-span-2">
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Skriv inn navnet ditt"
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={field}
        />
      </Field>
      <Field label="E-post" name="email" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Skriv inn e-posten din"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={field}
        />
      </Field>
      <Field label="Telefon" name="phone" error={errors.phone}>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Ditt telefonnummeret ditt"
          required
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          className={field}
        />
      </Field>
      <Field label="Melding" name="message" error={errors.message} className="sm:col-span-2">
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Din melding"
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${field} resize-y`}
        />
      </Field>

      {/* Spam trap: hidden from people, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Nettside
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-primary min-w-40 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
          ) : (
            <Send size={16} />
          )}
          Send
        </button>
        <p role="status" aria-live="polite" className="text-[15px]">
          {status === "success" && (
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-nordic-teal">
              <Check size={18} />
              {MSG.success}
            </span>
          )}
          {status === "error" && (
            <span className="inline-flex rounded-full bg-red-50 px-4 py-2 text-sm font-medium text-red-700">{MSG.error}</span>
          )}
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  className = "",
  children,
}: {
  label: string;
  name: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold text-nordic-deep">
        {label} <span className="text-nordic-coral">*</span>
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-[13.5px] font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
