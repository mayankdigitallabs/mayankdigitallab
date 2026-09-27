import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Wokha 2026",
  description: "Digital marketing for Wokha homestays near Doyang Amur Falcon roost, pineapple traders, retailers and hospitals. SEO and Google Ads to grow in 2026 onward.",
  keywords: ["digital marketing agency Wokha", "Wokha SEO agency", "Amur Falcon tourism marketing", "Wokha pineapple trade marketing", "Google Ads Wokha"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-wokha-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Wokha 2026",
    description: "Digital marketing for Wokha homestays near Doyang Amur Falcon roost, pineapple traders, retailers and hospitals. SEO and Google Ads to grow in 2026 onward.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-wokha-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/8134459/pexels-photo-8134459.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Wokha Nagaland for Amur Falcon tourism pineapple trade and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Wokha 2026", description: "Digital marketing for Wokha homestays near Doyang Amur Falcon roost, pineapple traders, retailers and hospitals. SEO and Google Ads to grow in 2026 onward.", images: ["https://images.pexels.com/photos/8134459/pexels-photo-8134459.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-wokha-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
