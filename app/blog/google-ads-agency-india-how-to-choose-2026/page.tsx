import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Choose Google Ads Agency India 2026",
  description: "Google Ads agency selection guide for India in 2026: red flags, common pricing models, reporting standards, and questions to ask before signing a contract.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/google-ads-agency-india-how-to-choose-2026" },
  openGraph: {
    title: "How to Choose a Google Ads Agency in India (2026 Buyer Guide)",
    description: "Google Ads agency selection guide for India in 2026: red flags, common pricing models, reporting standards, and questions to ask before signing a contract.",
    url: "https://www.mayankdigitallabs.in/blog/google-ads-agency-india-how-to-choose-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/9558710/pexels-photo-9558710.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "How to Choose a Google Ads Agency in India (2026 Buyer Guide)" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Choose a Google Ads Agency in India (2026 Buyer Guide)",
    description: "Google Ads agency selection guide for India in 2026: red flags, common pricing models, reporting standards, and questions to ask before signing a contract.",
    images: ["https://images.pexels.com/photos/9558710/pexels-photo-9558710.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "google-ads-agency-india-how-to-choose-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
