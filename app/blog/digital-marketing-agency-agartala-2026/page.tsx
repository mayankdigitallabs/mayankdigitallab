import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Agartala 2026",
  description: "Digital marketing for Agartala retailers, border traders, hospitals and coaching institutes near the Akhaura land port. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Agartala", "Agartala SEO agency", "Tripura digital marketing", "Agartala border trade marketing", "Google Ads Agartala"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-agartala-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Agartala 2026",
    description: "Digital marketing for Agartala retailers, border traders, hospitals and coaching institutes near the Akhaura land port. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-agartala-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/9285621/pexels-photo-9285621.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Agartala Tripura for retail border trade and healthcare businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Agartala 2026", description: "Digital marketing for Agartala retailers, border traders, hospitals and coaching institutes near the Akhaura land port. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/9285621/pexels-photo-9285621.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-agartala-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
