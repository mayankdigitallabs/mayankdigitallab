import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Jammu 2026",
  description: "Digital marketing for Jammu retailers, traders, hospitals and coaching institutes serving the winter capital and Vaishno Devi gateway. SEO for 2026 growth.",
  keywords: ["digital marketing agency Jammu", "Jammu SEO agency", "Jammu Kashmir digital marketing", "Jammu trade marketing", "Google Ads Jammu"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jammu-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Jammu 2026",
    description: "Digital marketing for Jammu retailers, traders, hospitals and coaching institutes serving the winter capital and Vaishno Devi gateway. SEO for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jammu-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/13689044/pexels-photo-13689044.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Jammu for retail trade and healthcare businesses near the Vaishno Devi gateway" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Jammu 2026", description: "Digital marketing for Jammu retailers, traders, hospitals and coaching institutes serving the winter capital and Vaishno Devi gateway. SEO for 2026 growth.", images: ["https://images.pexels.com/photos/13689044/pexels-photo-13689044.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-jammu-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
