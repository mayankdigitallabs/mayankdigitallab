import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Haldwani 2026",
  description: "Digital marketing for Haldwani retailers, coaching institutes, clinics and Kumaon-gateway traders. SEO and Google Ads plans to grow your business in 2026.",
  keywords: ["digital marketing agency Haldwani", "SEO Haldwani", "Kumaon trade Haldwani", "Haldwani coaching marketing", "Google Ads Uttarakhand"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-haldwani-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Haldwani 2026: Kumaon Gateway and Trade SEO",
    description: "Digital marketing for Haldwani retailers, coaching institutes, clinics and Kumaon-gateway traders. SEO and Google Ads plans to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-haldwani-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/8046151/pexels-photo-8046151.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Terraced croplands on the hills around Haldwani, Uttarakhand, in autumn" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Haldwani 2026", description: "Digital marketing for Haldwani Kumaon-gateway trade, coaching and SMBs. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/8046151/pexels-photo-8046151.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-haldwani-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
