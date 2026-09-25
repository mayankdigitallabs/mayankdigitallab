import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Tuensang 2026",
  description: "Digital marketing for Tuensang traders, retailers, hospitals and schools serving Nagaland's largest eastern district. SEO and Google Ads to grow in 2026.",
  keywords: ["digital marketing agency Tuensang", "Tuensang SEO agency", "eastern Nagaland digital marketing", "Tuensang trade marketing", "Google Ads Tuensang"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tuensang-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Tuensang 2026",
    description: "Digital marketing for Tuensang traders, retailers, hospitals and schools serving Nagaland's largest eastern district. SEO and Google Ads to grow in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tuensang-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/8134460/pexels-photo-8134460.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Tuensang Nagaland for eastern district trade retail and healthcare businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Tuensang 2026", description: "Digital marketing for Tuensang traders, retailers, hospitals and schools serving Nagaland's largest eastern district. SEO and Google Ads to grow in 2026.", images: ["https://images.pexels.com/photos/8134460/pexels-photo-8134460.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-tuensang-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
