import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Gyalshing 2026",
  description: "Digital marketing for Gyalshing traders, retailers, hospitals and coaching institutes serving West Sikkim's tourism gateway. SEO and Google Ads for 2026.",
  keywords: ["digital marketing agency Gyalshing", "Gyalshing SEO agency", "West Sikkim digital marketing", "Geyzing trade marketing", "Google Ads Gyalshing"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gyalshing-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Gyalshing 2026",
    description: "Digital marketing for Gyalshing traders, retailers, hospitals and coaching institutes serving West Sikkim's tourism gateway. SEO and Google Ads for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gyalshing-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/11467844/pexels-photo-11467844.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Gyalshing Sikkim for trade retail and healthcare businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Gyalshing 2026", description: "Digital marketing for Gyalshing traders, retailers, hospitals and coaching institutes serving West Sikkim's tourism gateway. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/11467844/pexels-photo-11467844.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-gyalshing-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
