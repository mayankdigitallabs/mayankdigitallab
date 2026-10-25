import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Tawang 2026",
  description: "Digital marketing for Tawang hotels near the monastery, tour operators, retailers and hospitals. SEO and Google Ads to grow your local business in 2026.",
  keywords: ["digital marketing agency Tawang", "Tawang SEO agency", "Tawang Monastery tourism marketing", "Sela Pass tourism marketing", "Google Ads Tawang"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tawang-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Tawang 2026",
    description: "Digital marketing for Tawang hotels near the monastery, tour operators, retailers and hospitals. SEO and Google Ads to grow your local business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tawang-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/39054729/pexels-photo-39054729.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Tawang Arunachal Pradesh for monastery tourism hospitality and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Tawang 2026", description: "Digital marketing for Tawang hotels near the monastery, tour operators, retailers and hospitals. SEO and Google Ads to grow your local business in 2026.", images: ["https://images.pexels.com/photos/39054729/pexels-photo-39054729.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-tawang-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
