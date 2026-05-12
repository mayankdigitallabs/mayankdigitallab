import type { Metadata } from "next";
import { AuditsClient } from "./AuditsClient";

export const metadata: Metadata = {
  title: "Fixed-Price Services — SEO Audit, Ads Audit & Strategy Call",
  description:
    "Get an SEO audit, Google/Meta Ads audit, or 30-min strategy call at a fixed price. No retainers. Clear deliverables. Pay securely via Razorpay.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/audits",
  },
  openGraph: {
    title: "Fixed-Price Services | Mayank Digital Labs",
    description:
      "SEO Audit ₹1,999 · Ads Audit ₹2,499 · Strategy Call ₹499. Fixed price, clear deliverables, pay online.",
    url: "https://www.mayankdigitallabs.in/audits",
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fixed-Price Services | Mayank Digital Labs",
    description: "SEO Audit · Ads Audit · Strategy Call. Fixed price, clear deliverables.",
  },
};

export default function AuditsPage() {
  return <AuditsClient />;
}
