import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Jowai 2026",
  description: "Digital marketing for Jowai limestone and cement traders, retailers, hospitals and Krang Suri tourism operators. SEO and Google Ads to grow in 2026 onward.",
  keywords: ["digital marketing agency Jowai", "Jowai SEO agency", "Jaintia Hills digital marketing", "Krang Suri tourism marketing", "Google Ads Jowai"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jowai-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Jowai 2026",
    description: "Digital marketing for Jowai limestone and cement traders, retailers, hospitals and Krang Suri tourism operators. SEO and Google Ads to grow in 2026 onward.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jowai-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2440023/pexels-photo-2440023.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Jowai Meghalaya for Jaintia Hills trade tourism and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Jowai 2026", description: "Digital marketing for Jowai limestone and cement traders, retailers, hospitals and Krang Suri tourism operators. SEO and Google Ads to grow in 2026 onward.", images: ["https://images.pexels.com/photos/2440023/pexels-photo-2440023.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-jowai-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
