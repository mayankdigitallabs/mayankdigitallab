import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Dharmanagar 2026",
  description: "Digital marketing for Dharmanagar traders, retailers, hospitals and coaching institutes serving northern Tripura. SEO and Google Ads for 2026 business growth.",
  keywords: ["digital marketing agency Dharmanagar", "Dharmanagar SEO agency", "north Tripura digital marketing", "Dharmanagar trade marketing", "Google Ads Dharmanagar"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dharmanagar-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Dharmanagar 2026",
    description: "Digital marketing for Dharmanagar traders, retailers, hospitals and coaching institutes serving northern Tripura. SEO and Google Ads for 2026 business growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dharmanagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/9285623/pexels-photo-9285623.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Dharmanagar Tripura for trade retail and healthcare businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Dharmanagar 2026", description: "Digital marketing for Dharmanagar traders, retailers, hospitals and coaching institutes serving northern Tripura. SEO and Google Ads for 2026 business growth.", images: ["https://images.pexels.com/photos/9285623/pexels-photo-9285623.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-dharmanagar-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
