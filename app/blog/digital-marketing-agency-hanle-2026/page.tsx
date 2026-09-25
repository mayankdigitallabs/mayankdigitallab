import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Hanle 2026",
  description: "Digital marketing for Hanle homestays in India's first Dark Sky Reserve, astro-tourism operators and retailers. SEO and Google Ads for 2026 business growth.",
  keywords: ["digital marketing agency Hanle", "Hanle SEO agency", "Hanle Dark Sky Reserve marketing", "Ladakh astro-tourism marketing", "Google Ads Hanle"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hanle-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Hanle 2026",
    description: "Digital marketing for Hanle homestays in India's first Dark Sky Reserve, astro-tourism operators and retailers. SEO and Google Ads for 2026 business growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hanle-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/14790158/pexels-photo-14790158.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Hanle Ladakh for dark sky astro-tourism and remote homestay businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Hanle 2026", description: "Digital marketing for Hanle homestays in India's first Dark Sky Reserve, astro-tourism operators and retailers. SEO and Google Ads for 2026 business growth.", images: ["https://images.pexels.com/photos/14790158/pexels-photo-14790158.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-hanle-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
