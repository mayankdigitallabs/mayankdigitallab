import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website Cost India 2026: Real Prices",
  description: "Website cost in India 2026 ranges from Rs 8,000 for a basic site to Rs 5 lakh+ for custom eCommerce. See real price breakdowns by type before you get a quote.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-much-does-a-website-cost-in-india-2026",
  },
  openGraph: {
    title: "How Much Does a Website Cost in India? 2026 Prices",
    description: "Website cost in India 2026 ranges from Rs 8,000 for a basic site to Rs 5 lakh+ for custom eCommerce. See real price breakdowns by type before you get a quote.",
    url: "https://www.mayankdigitallabs.in/blog/how-much-does-a-website-cost-in-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "website cost in India 2026 - laptop with web design on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How Much Does a Website Cost in India? 2026 Prices",
    description: "Website cost in India 2026 ranges from Rs 8,000 for a basic site to Rs 5 lakh+ for custom eCommerce. See real price breakdowns by type before you get a quote.",
    images: ["https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WebsiteCostIndiaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "how-much-does-a-website-cost-in-india-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
