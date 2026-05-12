import type { Metadata } from "next";
import { Suspense } from "react";
import { pricingSections } from "@/data/pricing";
import { PricingClient } from "./PricingClient";

export const metadata: Metadata = {
  title: "Pricing — Website, SEO, Ads, AI Automation & More",
  description:
    "Transparent pricing for website development, SEO, Google Ads, Meta Ads, social media, AI automation, and graphic design. Clear scope, no hidden fees.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/pricing",
  },
  openGraph: {
    title: "Pricing | Mayank Digital Labs",
    description:
      "Transparent pricing for all digital marketing services. Website, SEO, Ads, AI automation and more.",
    url: "https://www.mayankdigitallabs.in/pricing",
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US",
  },
};

export default function PricingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <PricingClient sections={pricingSections} />
    </Suspense>
  );
}
