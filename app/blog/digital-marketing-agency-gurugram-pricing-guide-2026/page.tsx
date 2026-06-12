import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Gurugram Agency Pricing Guide 2026",
  description:
    "Real 2026 pricing for Gurugram digital marketing agencies: SEO, Google Ads, social. 10-point checklist, red flags, and Delhi vs Noida cost comparison inside.",
  keywords: [
    "digital marketing agency in gurugram",
    "best digital marketing company gurugram",
    "seo agency gurugram",
    "digital marketing services gurugram price",
    "digital marketing cost gurugram",
    "gurugram ppc agency pricing",
    "social media marketing gurugram cost",
    "hire digital marketing agency gurgaon",
    "google ads agency gurugram price",
    "digital marketing freelancer gurugram",
    "small business digital marketing gurugram",
    "delhi vs gurugram vs noida agency pricing",
    "digital marketing retainer india"
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gurugram-pricing-guide-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Gurugram: 2026 Pricing Guide",
    description:
      "Real 2026 pricing for Gurugram digital marketing agencies: SEO, Google Ads, social. 10-point checklist, red flags, and Delhi vs Noida cost comparison inside.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gurugram-pricing-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3183188/pexels-photo-3183188.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Founder comparing digital marketing agency pricing in Gurugram on laptop with checklist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Gurugram: 2026 Pricing Guide",
    description:
      "Real 2026 pricing for Gurugram digital marketing agencies: SEO, Google Ads, social. 10-point checklist, red flags, and Delhi vs Noida cost comparison inside.",
    images: [
      "https://images.pexels.com/photos/3183188/pexels-photo-3183188.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingAgencyGurugramPricingGuide2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-gurugram-pricing-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
