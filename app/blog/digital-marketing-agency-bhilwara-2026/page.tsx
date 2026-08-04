import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bhilwara 2026",
  description:
    "Digital marketing agency in Bhilwara for synthetic textiles, polyester yarn exports, and powerloom businesses. SEO and Google Ads to grow your Bhilwara business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhilwara-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bhilwara 2026 - Textile City",
    description:
      "Digital marketing agency in Bhilwara for synthetic textiles, polyester yarn exports, and powerloom businesses. SEO and Google Ads to grow your Bhilwara business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhilwara-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8246743/pexels-photo-8246743.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Textile production line with thread spools in an Indian factory, representing Bhilwara's textile industry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bhilwara 2026 - Textile City",
    description:
      "Digital marketing agency in Bhilwara for synthetic textiles, polyester yarn exports, and powerloom businesses. SEO and Google Ads to grow your Bhilwara business in 2026.",
    images: [
      "https://images.pexels.com/photos/8246743/pexels-photo-8246743.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BhilwaraPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-bhilwara-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
