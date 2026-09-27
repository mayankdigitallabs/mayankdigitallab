import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Raipur 2026",
  description: "Digital marketing for Raipur steel traders, real estate developers, hospitals and Naya Raipur startups. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Raipur", "Raipur SEO agency", "Naya Raipur digital marketing", "Raipur steel trader marketing", "Google Ads Raipur"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-raipur-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Raipur 2026",
    description: "Digital marketing for Raipur steel traders, real estate developers, hospitals and Naya Raipur startups. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-raipur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/236709/pexels-photo-236709.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Raipur Chhattisgarh for steel trading real estate and Naya Raipur businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Raipur 2026", description: "Digital marketing for Raipur steel traders, real estate developers, hospitals and Naya Raipur startups. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/236709/pexels-photo-236709.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-raipur-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
