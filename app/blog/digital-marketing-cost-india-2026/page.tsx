import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Cost India 2026",
  description: "Digital marketing cost in India 2026: SEO from Rs 8,000/mo, Google Ads Rs 15,000+, social media Rs 6,000+. Compare packages, hidden fees and ROI before you hire.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-cost-india-2026",
  },
  openGraph: {
    title: "How Much Does Digital Marketing Cost in India 2026?",
    description: "Digital marketing cost in India 2026: SEO from Rs 8,000/mo, Google Ads Rs 15,000+, social media Rs 6,000+. Compare packages, hidden fees and ROI before you hire.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-cost-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Team reviewing digital marketing budget and pricing in India 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Cost India 2026: Complete Pricing Guide",
    description: "Digital marketing cost in India 2026: SEO from Rs 8,000/mo, Google Ads Rs 15,000+, social media Rs 6,000+. Compare packages, hidden fees and ROI before you hire.",
    images: [
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    creator: "@mayankdigitallabs",
  },
};

export default function DigitalMarketingCostIndiaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-cost-india-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
