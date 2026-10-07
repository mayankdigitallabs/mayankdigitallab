"use client";

import { FormEvent, useMemo, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import mixpanel from "mixpanel-browser";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type LeadFormProps = {
  compact?: boolean;
  /** Override the selectable chips, e.g. marketplaces on the e-commerce pages. */
  serviceOptions?: string[];
  servicesLabel?: string;
  heading?: string;
  description?: string;
  submitLabel?: string;
};

const defaultServiceOptions = ["Web Dev", "SEO", "Social Media", "Ads", "Email Marketing", "Branding", "Other"];

export function LeadForm({
  compact = false,
  serviceOptions = defaultServiceOptions,
  servicesLabel = "Services Interested In",
  heading = "Tell us about your growth goals",
  description = "Share your details and we will send a custom growth roadmap within 24 hours.",
  submitLabel = "Book Free Strategy Call"
}: LeadFormProps) {
  const router = useRouter();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const formClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

  const servicesError = useMemo(() => errors.services, [errors.services]);

  function validate(formData: FormData) {
    const nextErrors: Record<string, string> = {};
    const requiredFields = [
      ["fullName", "Full name is required."],
      ["businessName", "Business name is required."],
      ["email", "Email is required."],
      ["phone", "Phone is required."],
      ["budget", "Please select a monthly budget."]
    ] as const;

    requiredFields.forEach(([field, message]) => {
      const value = formData.get(field)?.toString().trim();
      if (!value) nextErrors[field] = message;
    });

    const email = formData.get("email")?.toString().trim() ?? "";
    const phone = formData.get("phone")?.toString().trim() ?? "";

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (phone && !/^[+]?[0-9\s-]{7,18}$/.test(phone)) {
      nextErrors.phone = "Enter a valid phone number with country code.";
    }

    if (!selectedServices.length) {
      nextErrors.services = "Select at least one option.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    if (!validate(formData)) return;

    setSubmitting(true);
    setSubmitError("");
    let ok = false;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.get("fullName"),
          businessName: formData.get("businessName"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          website: formData.get("website"),
          budget: formData.get("budget"),
          services: selectedServices,
          message: formData.get("message"),
        }),
      });
      ok = res.ok;
    } catch {
      ok = false;
    }

    if (!ok) {
      // Keep the visitor's input and tell them, so a failed send is never mistaken for a lead.
      setSubmitting(false);
      setSubmitError(
        `We could not send your details. Please try again, or contact us directly at ${siteConfig.email} or ${siteConfig.phone}.`
      );
      return;
    }

    mixpanel.track('lead_form_submitted', {
      services_selected: selectedServices,
      budget: Number(formData.get('budget')) || 0,
      has_website: Boolean(formData.get('website')?.toString().trim()),
    });
    setSubmitting(false);
    setSubmitted(true);
    form.reset();
    setSelectedServices([]);
    setErrors({});
    router.push("/thank-you");
  }

  function toggleService(service: string) {
    setSubmitted(false);
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <p className="text-2xl font-semibold text-ink-900">{heading}</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>

      <form ref={formRef} className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
        <div className={cn("grid gap-4", compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2")}>
          <div>
            <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input id="fullName" name="fullName" className={formClass} />
            {errors.fullName ? <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p> : null}
          </div>
          <div>
            <label htmlFor="businessName" className="mb-2 block text-sm font-medium text-slate-700">
              Business Name
            </label>
            <input id="businessName" name="businessName" className={formClass} />
            {errors.businessName ? <p className="mt-1 text-xs text-rose-600">{errors.businessName}</p> : null}
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input id="email" type="email" name="email" className={formClass} />
            {errors.email ? <p className="mt-1 text-xs text-rose-600">{errors.email}</p> : null}
          </div>
          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">
              Phone (with country code)
            </label>
            <input id="phone" type="tel" name="phone" className={formClass} placeholder="+1 555 123 4567" />
            {errors.phone ? <p className="mt-1 text-xs text-rose-600">{errors.phone}</p> : null}
          </div>
          <div>
            <label htmlFor="website" className="mb-2 block text-sm font-medium text-slate-700">
              Website URL (optional)
            </label>
            <input id="website" type="url" name="website" className={formClass} placeholder="https://example.com" />
          </div>
          <div>
            <label htmlFor="budget" className="mb-2 block text-sm font-medium text-slate-700">
              Monthly Marketing Budget (₹)
            </label>
            <input
              id="budget"
              name="budget"
              type="number"
              min="0"
              className={formClass}
              placeholder="e.g. 25000"
              onKeyDown={(e) => ["e", "E", "+", "-", "."].includes(e.key) && e.preventDefault()}
            />
            {errors.budget ? <p className="mt-1 text-xs text-rose-600">{errors.budget}</p> : null}
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-slate-700">{servicesLabel}</legend>
          <div className="flex flex-wrap gap-2">
            {serviceOptions.map((option) => {
              const checked = selectedServices.includes(option);
              return (
                <label
                  key={option}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition",
                    checked
                      ? "border-brand-500 bg-brand-50 text-brand-700"
                      : "border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-600"
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    value={option}
                    checked={checked}
                    onChange={() => toggleService(option)}
                    className="sr-only"
                  />
                  {option}
                </label>
              );
            })}
          </div>
          {servicesError ? <p className="mt-1 text-xs text-rose-600">{servicesError}</p> : null}
        </fieldset>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">
            Message / Project Details
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className={formClass}
            placeholder="Tell us your goals, timeline, and current challenges."
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center rounded-full bg-ink-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink-800 disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Sending…" : submitLabel}
        </button>

        {submitError ? (
          <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {submitError}
          </p>
        ) : null}

        {submitted ? (
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Thanks for reaching out. We have received your details and will contact you soon.
          </p>
        ) : null}

        <ul className="flex flex-wrap gap-3 text-xs text-slate-500">
          {siteConfig.trustPoints.map((point) => (
            <li key={point} className="rounded-full border border-slate-200 px-3 py-1">
              {point}
            </li>
          ))}
        </ul>
      </form>
    </div>
  );
}

