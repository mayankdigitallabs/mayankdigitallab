import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Pasighat 2026",
  description: "Digital marketing for Pasighat rafting operators on the Siang river, retailers, hospitals and traders in eastern Arunachal. SEO and Google Ads for 2026.",
  keywords: ["digital marketing agency Pasighat", "Pasighat SEO agency", "Siang river rafting marketing", "eastern Arunachal digital marketing", "Google Ads Pasighat"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pasighat-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Pasighat 2026",
    description: "Digital marketing for Pasighat rafting operators on the Siang river, retailers, hospitals and traders in eastern Arunachal. SEO and Google Ads for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pasighat-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/10346735/pexels-photo-10346735.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Pasighat Arunachal Pradesh for river rafting adventure tourism and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Pasighat 2026", description: "Digital marketing for Pasighat rafting operators on the Siang river, retailers, hospitals and traders in eastern Arunachal. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/10346735/pexels-photo-10346735.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-pasighat-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
