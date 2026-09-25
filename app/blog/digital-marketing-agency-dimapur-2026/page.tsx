import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Dimapur 2026",
  description: "Digital marketing for Dimapur traders, transport businesses, retailers and hospitals at Nagaland's main commercial gateway. SEO and Google Ads for 2026.",
  keywords: ["digital marketing agency Dimapur", "Dimapur SEO agency", "Nagaland trade marketing", "Dimapur transport marketing", "Google Ads Dimapur"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dimapur-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Dimapur 2026",
    description: "Digital marketing for Dimapur traders, transport businesses, retailers and hospitals at Nagaland's main commercial gateway. SEO and Google Ads for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dimapur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/8134457/pexels-photo-8134457.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Dimapur Nagaland for trade transport and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Dimapur 2026", description: "Digital marketing for Dimapur traders, transport businesses, retailers and hospitals at Nagaland's main commercial gateway. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/8134457/pexels-photo-8134457.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-dimapur-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
