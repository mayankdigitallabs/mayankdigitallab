import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Lunglei 2026",
  description: "Digital marketing for Lunglei fruit traders, retailers, hospitals and coaching institutes serving southern Mizoram. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Lunglei", "Lunglei SEO agency", "southern Mizoram digital marketing", "Lunglei fruit trade marketing", "Google Ads Lunglei"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-lunglei-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Lunglei 2026",
    description: "Digital marketing for Lunglei fruit traders, retailers, hospitals and coaching institutes serving southern Mizoram. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-lunglei-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/6045297/pexels-photo-6045297.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Lunglei Mizoram for fruit trade retail and healthcare businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Lunglei 2026", description: "Digital marketing for Lunglei fruit traders, retailers, hospitals and coaching institutes serving southern Mizoram. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/6045297/pexels-photo-6045297.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-lunglei-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
