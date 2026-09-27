import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Thoubal 2026",
  description: "Digital marketing for Thoubal rice and produce traders, retailers, hospitals and coaching institutes in Manipur's valley. SEO and Google Ads for 2026.",
  keywords: ["digital marketing agency Thoubal", "Thoubal SEO agency", "Manipur agriculture marketing", "Thoubal retail marketing", "Google Ads Thoubal"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-thoubal-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Thoubal 2026",
    description: "Digital marketing for Thoubal rice and produce traders, retailers, hospitals and coaching institutes in Manipur's valley. SEO and Google Ads for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-thoubal-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4993096/pexels-photo-4993096.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Thoubal Manipur for agricultural trade and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Thoubal 2026", description: "Digital marketing for Thoubal rice and produce traders, retailers, hospitals and coaching institutes in Manipur's valley. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/4993096/pexels-photo-4993096.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-thoubal-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
