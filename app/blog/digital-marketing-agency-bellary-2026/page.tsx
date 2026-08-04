import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bellary 2026",
  description:
    "Digital marketing for Bellary iron ore, mining supply chain, and steel businesses. SEO, Google Ads, and lead generation for Ballari companies in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bellary-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bellary 2026 - Mining & Steel",
    description:
      "Digital marketing for Bellary iron ore, mining supply chain, and steel businesses. SEO, Google Ads, and lead generation for Ballari companies in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bellary-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/31721779/pexels-photo-31721779.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Open-pit iron ore mine with haul trucks, representing Bellary's mining economy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bellary 2026 - Mining & Steel",
    description:
      "Digital marketing for Bellary iron ore, mining supply chain, and steel businesses. SEO, Google Ads, and lead generation for Ballari companies in 2026.",
    images: [
      "https://images.pexels.com/photos/31721779/pexels-photo-31721779.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BellaryPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-bellary-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
