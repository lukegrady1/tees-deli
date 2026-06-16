"use client";

import { useId, useState } from "react";
import { CheckCircle, Phone } from "@phosphor-icons/react";
import { BIZ } from "@/lib/business";
import { cn } from "@/lib/cn";

/**
 * Catering quote request form.
 *
 * NOT WIRED to a backend yet (per project decision) — it validates client-side
 * and shows a confirmation, but does NOT transmit anything. Submission handling
 * lives in `handleSubmit`; drop a fetch()/server action there when the
 * destination is confirmed. No personal data ever touches the URL, and the form
 * never auto-submits.
 */

const CATERING_TYPES = [
  "Corporate breakfast or lunch",
  "Boxed lunches (team / travel)",
  "Company or family BBQ",
  "Breakfast Pizza order",
  "Graduation / reunion / party",
  "Bereavement meal",
  "Something else",
];

type Fields = {
  name: string;
  contact: string;
  eventDate: string;
  headcount: string;
  type: string;
  notes: string;
};

const EMPTY: Fields = {
  name: "",
  contact: "",
  eventDate: "",
  headcount: "",
  type: "",
  notes: "",
};

export function QuoteForm({ className }: { className?: string }) {
  const uid = useId();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function set<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = "Please add your name.";
    if (!fields.contact.trim())
      next.contact = "A phone or email so we can reach you.";
    if (!fields.eventDate) next.eventDate = "When's the event?";
    if (!fields.headcount.trim()) next.headcount = "Roughly how many people?";
    else if (Number(fields.headcount) <= 0)
      next.headcount = "Enter a number of guests.";
    if (!fields.type) next.type = "Pick the closest catering type.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  // Controlled submit — preventDefault, no native GET, no URL params.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    // TODO: wire to a real destination (server action / form endpoint / email)
    // once confirmed. Until then we only confirm receipt locally.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-3xl bg-forest p-8 text-cream shadow-[var(--shadow-card)]",
          className,
        )}
        role="status"
      >
        <CheckCircle weight="fill" size={44} className="text-yellow" />
        <h3 className="mt-4 font-display text-2xl font-bold">
          Thanks, {fields.name.split(" ")[0] || "there"}!
        </h3>
        <p className="mt-2 text-cream/80 leading-relaxed">
          Your request is noted. For the fastest turnaround on{" "}
          {fields.eventDate ? `your ${fields.eventDate} event` : "your event"},
          give us a call — we answer 6am–10pm, any day.
        </p>
        <a
          href={BIZ.phoneHref}
          className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-tomato px-5 font-bold text-cream"
        >
          <Phone weight="fill" /> Call {BIZ.phone}
        </a>
        <button
          type="button"
          onClick={() => {
            setFields(EMPTY);
            setSubmitted(false);
          }}
          className="mt-4 block text-sm font-semibold text-cream/70 underline underline-offset-4 hover:text-cream"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "rounded-3xl bg-card p-6 ring-1 ring-line shadow-[var(--shadow-card)] sm:p-8",
        className,
      )}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={`${uid}-name`}
          label="Your name"
          error={errors.name}
          className="sm:col-span-2"
        >
          <input
            id={`${uid}-name`}
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            className={inputCls(!!errors.name)}
            placeholder="Jordan Rivera"
          />
        </Field>

        <Field id={`${uid}-contact`} label="Phone or email" error={errors.contact}>
          <input
            id={`${uid}-contact`}
            type="text"
            inputMode="email"
            value={fields.contact}
            onChange={(e) => set("contact", e.target.value)}
            className={inputCls(!!errors.contact)}
            placeholder="(978) 555-0100"
          />
        </Field>

        <Field id={`${uid}-date`} label="Event date" error={errors.eventDate}>
          <input
            id={`${uid}-date`}
            type="date"
            value={fields.eventDate}
            onChange={(e) => set("eventDate", e.target.value)}
            className={inputCls(!!errors.eventDate)}
          />
        </Field>

        <Field id={`${uid}-count`} label="Headcount" error={errors.headcount}>
          <input
            id={`${uid}-count`}
            type="number"
            min={1}
            value={fields.headcount}
            onChange={(e) => set("headcount", e.target.value)}
            className={inputCls(!!errors.headcount)}
            placeholder="25"
          />
        </Field>

        <Field id={`${uid}-type`} label="Catering type" error={errors.type}>
          <select
            id={`${uid}-type`}
            value={fields.type}
            onChange={(e) => set("type", e.target.value)}
            className={cn(inputCls(!!errors.type), "appearance-none bg-card")}
          >
            <option value="" disabled>
              Choose one…
            </option>
            {CATERING_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id={`${uid}-notes`}
          label="Anything else? (optional)"
          className="sm:col-span-2"
        >
          <textarea
            id={`${uid}-notes`}
            rows={3}
            value={fields.notes}
            onChange={(e) => set("notes", e.target.value)}
            className={cn(inputCls(false), "resize-y")}
            placeholder="Dietary needs, delivery vs. pickup, budget per head…"
          />
        </Field>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-tomato px-6 text-base font-bold text-cream shadow-[0_8px_24px_-8px_rgba(230,58,46,0.6)] transition-[transform,background-color] duration-150 hover:bg-tomato-deep active:scale-[0.98] sm:w-auto"
      >
        Request my quote
      </button>
      <p className="mt-3 text-sm text-muted">
        Prefer to talk it through?{" "}
        <a
          href={BIZ.phoneHref}
          className="font-semibold text-forest underline underline-offset-4"
        >
          Call {BIZ.phone}
        </a>{" "}
        — 6am–10pm, any day.
      </p>
    </form>
  );
}

function inputCls(hasError: boolean) {
  return cn(
    "w-full rounded-2xl border bg-card px-4 py-3 text-base text-ink shadow-sm transition-colors",
    "placeholder:text-muted/60 focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/30",
    hasError ? "border-tomato" : "border-line",
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error && (
        <span className="text-sm font-medium text-tomato" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
