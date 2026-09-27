import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Mokokchung 2026",
  description: "Digital marketing for Mokokchung schools, craft sellers, retailers and hospitals in Nagaland's Ao heartland. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Mokokchung", "Mokokchung SEO agency", "Ao Naga marketing", "Mokokchung education marketing", "Google Ads Mokokchung"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mokokchung-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Mokokchung 2026",
    description: "Digital marketing for Mokokchung schools, craft sellers, retailers and hospitals in Nagaland's Ao heartland. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mokokchung-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/8134458/pexels-photo-8134458.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Mokokchung Nagaland for education craft and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Mokokchung 2026", description: "Digital marketing for Mokokchung schools, craft sellers, retailers and hospitals in Nagaland's Ao heartland. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/8134458/pexels-photo-8134458.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-mokokchung-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
