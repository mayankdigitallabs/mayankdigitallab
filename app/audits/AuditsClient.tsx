"use client";

import Script from "next/script";
import { useState } from "react";

declare global {
  interface Window {
    Razorpay?: any;
  }
}

const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

interface Service {
  id: string;
  name: string;
  tagline: string;
  price: number;
  deliverable: string;
  includes: string[];
  badge?: string;
}

const services: Service[] = [
  {
    id: "strategy-call",
    name: "Strategy Call",
    tagline: "Clarity on your next move — in 30 minutes",
    price: 499,
    deliverable: "Call booked within 24 hours",
    badge: "Most Popular",
    includes: [
      "30-minute 1:1 call with Mayank",
      "Marketing plan tailored to your business",
      "Honest assessment — no fluff",
      "Recording sent to you after the call",
      "₹499 fully adjusted if you hire us",
    ],
  },
  {
    id: "seo-audit",
    name: "SEO Audit Report",
    tagline: "Find exactly why your site isn't ranking",
    price: 1999,
    deliverable: "PDF report in 48 hours",
    includes: [
      "Full on-page SEO analysis",
      "Technical errors — crawlability, indexing, speed",
      "Keyword gap vs. your top 2 competitors",
      "Meta title & description review (all pages)",
      "30+ point checklist with priority fixes",
      "PDF report — actionable, not generic",
    ],
  },
  {
    id: "ads-audit",
    name: "Google / Meta Ads Audit",
    tagline: "Find wasted spend and fix what's killing ROI",
    price: 2499,
    deliverable: "PDF report in 48 hours",
    includes: [
      "Wasted spend analysis by keyword/ad set",
      "Quality Score & relevance review",
      "Audience targeting gaps identified",
      "Ad copy effectiveness check",
      "Bidding strategy review",
      "Priority fix list — ranked by impact",
    ],
  },
];

export function AuditsClient() {
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [status, setStatus] = useState<Record<string, "idle" | "loading" | "success" | "error">>({});
  const [message, setMessage] = useState<Record<string, string>>({});

  async function handlePayment(service: Service) {
    if (!keyId) {
      setStatus((s) => ({ ...s, [service.id]: "error" }));
      setMessage((m) => ({ ...m, [service.id]: "Payment not configured. Please contact us directly." }));
      return;
    }
    if (!scriptLoaded || !window.Razorpay) {
      setStatus((s) => ({ ...s, [service.id]: "error" }));
      setMessage((m) => ({ ...m, [service.id]: "Payment loading, please try again in a moment." }));
      return;
    }

    setStatus((s) => ({ ...s, [service.id]: "loading" }));
    setMessage((m) => ({ ...m, [service.id]: "" }));
    setActiveId(service.id);

    try {
      const paise = service.price * 100;
      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: paise,
          currency: "INR",
          receipt: `${service.id}_${Date.now()}`,
        }),
      });

      if (!orderRes.ok) {
        const err = await orderRes.json();
        throw new Error(err?.error || "Could not create order.");
      }

      const orderData = await orderRes.json();

      const options = {
        key: keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.order_id,
        name: "Mayank Digital Labs",
        description: service.name,
        image: "/icon.svg",
        handler: async (response: any) => {
          const verifyRes = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          if (!verifyRes.ok) {
            setStatus((s) => ({ ...s, [service.id]: "error" }));
            setMessage((m) => ({ ...m, [service.id]: "Payment received but verification failed. Please contact us." }));
            return;
          }
          setStatus((s) => ({ ...s, [service.id]: "success" }));
          setMessage((m) => ({ ...m, [service.id]: "Payment confirmed! We'll be in touch within 24 hours." }));
          setActiveId(null);
        },
        modal: {
          ondismiss: () => {
            setStatus((s) => ({ ...s, [service.id]: "idle" }));
            setMessage((m) => ({ ...m, [service.id]: "" }));
            setActiveId(null);
          },
        },
        prefill: {
          name: "",
          email: "",
          contact: "",
        },
        theme: { color: "#2563eb" },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (failure: any) => {
        setStatus((s) => ({ ...s, [service.id]: "error" }));
        setMessage((m) => ({
          ...m,
          [service.id]: failure?.error?.description || "Payment failed. Please try again.",
        }));
        setActiveId(null);
      });
      rzp.open();
    } catch (err: any) {
      setStatus((s) => ({ ...s, [service.id]: "error" }));
      setMessage((m) => ({ ...m, [service.id]: err?.message || "Something went wrong." }));
      setActiveId(null);
    }
  }

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => setScriptLoaded(true)}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-ink-900 to-[#0d1633] px-6 py-20 text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-400">
          Fixed-Price Services
        </p>
        <h1 className="mx-auto max-w-2xl font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
          Get a clear answer.<br />Pay a fixed price.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400">
          No retainers, no vague quotes. Pick one of these, pay online, get a
          concrete deliverable. Everything else starts with the Strategy Call.
        </p>
      </section>

      {/* Cards */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service) => {
            const state = status[service.id] ?? "idle";
            const msg = message[service.id] ?? "";
            const isLoading = state === "loading" && activeId === service.id;

            return (
              <div
                key={service.id}
                className={`relative flex flex-col rounded-2xl border bg-white p-8 shadow-sm transition-shadow hover:shadow-md ${
                  service.badge ? "border-brand-400 ring-1 ring-brand-400/40" : "border-slate-200"
                }`}
              >
                {service.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-white">
                    {service.badge}
                  </span>
                )}

                <div className="mb-6 flex-1">
                  <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-slate-400">
                    {service.deliverable}
                  </p>
                  <h2 className="mb-2 font-heading text-xl font-bold text-slate-900">
                    {service.name}
                  </h2>
                  <p className="mb-5 text-sm leading-relaxed text-slate-500">{service.tagline}</p>

                  <div className="mb-6 flex items-baseline gap-1">
                    <span className="font-mono text-[13px] text-slate-400">₹</span>
                    <span className="font-heading text-4xl font-bold text-slate-900">
                      {service.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-sm text-slate-400">one-time</span>
                  </div>

                  <ul className="space-y-2">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="mt-0.5 shrink-0 text-brand-500">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {state === "success" ? (
                  <div className="rounded-xl bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-700">
                    ✅ {msg}
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handlePayment(service)}
                      disabled={isLoading}
                      className="mt-auto w-full rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isLoading ? "Opening checkout…" : `Pay ₹${service.price.toLocaleString("en-IN")} →`}
                    </button>

                    {state === "error" && msg && (
                      <p className="mt-3 text-center text-xs text-red-600">{msg}</p>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Trust bar */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center font-mono text-xs text-slate-400">
          <span>🔒 Secured by Razorpay</span>
          <span>·</span>
          <span>UPI · Cards · Net Banking · Wallets accepted</span>
          <span>·</span>
          <span>Questions? <a href="/contact" className="text-brand-500 hover:underline">Contact us</a></span>
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-16 max-w-2xl space-y-6">
          <h2 className="font-heading text-2xl font-bold text-slate-900">Common questions</h2>

          {[
            {
              q: "What happens after I pay?",
              a: "For the Strategy Call, we reach out within 24 hours to schedule. For audits, you receive a detailed PDF report within 48 hours on the email used at checkout.",
            },
            {
              q: "Can I get a refund?",
              a: "If we haven't started the audit or scheduled the call, yes — full refund, no questions. Once work has started, refunds are not available. Email us at mayankdigitallab@gmail.com.",
            },
            {
              q: "What if I want a custom scope beyond these?",
              a: "These are our only fixed-price products. Everything else (ongoing SEO, ads management, web development) is custom-scoped after a discovery call. Start with the Strategy Call.",
            },
            {
              q: "Is the ₹499 for the Strategy Call refundable?",
              a: "It's not refunded — it's adjusted against your project cost if you hire us. If you don't hire us, it's ₹499 for 30 minutes of focused, honest advice. Most people find it worth it.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="border-b border-slate-100 pb-6">
              <h3 className="mb-2 font-semibold text-slate-900">{q}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
