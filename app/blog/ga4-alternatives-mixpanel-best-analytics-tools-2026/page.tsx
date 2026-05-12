import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Best GA4 Alternatives 2026: Mixpanel & More",
  description:
    "Tired of GA4? Discover Mixpanel, Amplitude, PostHog, Plausible & Matomo — the best GA4 alternatives in 2026. Free & paid options with pricing compared.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ga4-alternatives-mixpanel-best-analytics-tools-2026",
  },
  openGraph: {
    title: "Best GA4 Alternatives 2026: Mixpanel & More",
    description:
      "Tired of GA4? Discover Mixpanel, Amplitude, PostHog, Plausible & Matomo — the best GA4 alternatives in 2026. Free & paid options with pricing compared.",
    url: "https://www.mayankdigitallabs.in/blog/ga4-alternatives-mixpanel-best-analytics-tools-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Best GA4 alternatives 2026 — Mixpanel and other analytics tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best GA4 Alternatives 2026: Mixpanel & More",
    description:
      "Tired of GA4? Discover Mixpanel, Amplitude, PostHog, Plausible & Matomo — the best GA4 alternatives in 2026.",
    images: [
      "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "ga4-alternatives-mixpanel-best-analytics-tools-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
