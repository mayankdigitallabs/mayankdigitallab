import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Pahalgam 2026",
  description: "Digital marketing for Pahalgam hotels near the Amarnath Yatra base, trekking operators and retailers. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Pahalgam", "Pahalgam SEO agency", "Amarnath Yatra marketing", "Pahalgam trekking marketing", "Google Ads Pahalgam"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pahalgam-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Pahalgam 2026",
    description: "Digital marketing for Pahalgam hotels near the Amarnath Yatra base, trekking operators and retailers. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pahalgam-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/13689047/pexels-photo-13689047.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Pahalgam Kashmir for Amarnath Yatra trekking and hospitality businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Pahalgam 2026", description: "Digital marketing for Pahalgam hotels near the Amarnath Yatra base, trekking operators and retailers. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/13689047/pexels-photo-13689047.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-pahalgam-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
