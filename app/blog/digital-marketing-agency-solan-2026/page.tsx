import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Solan 2026",
  description: "Digital marketing for Solan mushroom growers, pharma manufacturers, education institutes and breweries. SEO and Google Ads to grow your Solan business in 2026.",
  keywords: ["digital marketing agency Solan", "Solan mushroom city marketing", "Solan pharma B2B", "Solan brewery SEO", "SEO Himachal Pradesh"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-solan-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Solan 2026: Mushroom City, Pharma and Education",
    description: "Digital marketing for Solan mushroom growers, pharma manufacturers, education institutes and breweries. SEO and Google Ads to grow your Solan business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-solan-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184473/pexels-photo-3184473.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Solan Himachal Pradesh" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Solan 2026", description: "Digital marketing for Solan Baddi pharma vendors, mushroom growers and Shoolini/Bahra universities. SEO for 2026.", images: ["https://images.pexels.com/photos/3184473/pexels-photo-3184473.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-solan-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
