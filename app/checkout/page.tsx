import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Razorpay Checkout",
  robots: { index: false, follow: true },
  description:
    "Pay securely through Razorpay standard checkout. Create payment orders, verify signatures, and complete transactions with Razorpay in INR.",
  alternates: { canonical: `${siteConfig.domain}/checkout` },
  openGraph: {
    title: "Razorpay Checkout | Mayank Digital Labs",
    description:
      "Pay securely through Razorpay standard checkout. Create orders and verify payments using Razorpay API.",
    url: `${siteConfig.domain}/checkout`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Razorpay Checkout with Mayank Digital Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Razorpay Checkout | Mayank Digital Labs",
    description:
      "Pay securely through Razorpay standard checkout. Create orders and verify payments using Razorpay API.",
    images: ["/opengraph-image"],
  },
};

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">Razorpay Payment</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Razorpay Standard Checkout
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Use Razorpay to pay with a secure modal. Orders are created on the server, signatures are verified on the server, and your secret key never reaches the browser.
          </p>
          <p className="text-sm text-slate-500">
            You can also pay using our Razorpay store at{' '}
            <a href="https://razorpay.me/@mayankdigitallabs" target="_blank" rel="noreferrer" className="font-semibold text-brand-600 underline">
              razorpay.me/@mayankdigitallabs
            </a>
            .
          </p>
        </div>

        <CheckoutClient />
      </section>
    </main>
  );
}
