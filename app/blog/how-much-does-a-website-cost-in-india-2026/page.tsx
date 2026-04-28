import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How Much Does a Website Cost in India 2026? Full Guide",
  description: "Website cost in India 2026: from ₹5,000 landing pages to ₹5 lakh custom builds. Full breakdown of WordPress, eCommerce & custom website prices.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-much-does-a-website-cost-in-india-2026",
  },
  openGraph: {
    title: "How Much Does a Website Cost in India 2026? Full Price Guide",
    description: "Real website cost breakdown for India 2026 — from ₹5,000 landing pages to ₹5 lakh custom builds. Includes WordPress, eCommerce & custom costs.",
    url: "https://www.mayankdigitallabs.in/blog/how-much-does-a-website-cost-in-india-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "website cost in India 2026 — laptop with web design on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How Much Does a Website Cost in India 2026?",
    description: "Real website cost breakdown for India 2026. From ₹5,000 to ₹5 lakh — know what you're paying for.",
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
