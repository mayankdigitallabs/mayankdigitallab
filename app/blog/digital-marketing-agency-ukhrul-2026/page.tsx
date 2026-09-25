import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Ukhrul 2026",
  description: "Digital marketing for Ukhrul homestays near Shirui Lily, horticulture traders, retailers and schools in Manipur's hills. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Ukhrul", "Ukhrul SEO agency", "Shirui Lily tourism marketing", "Manipur hills digital marketing", "Google Ads Ukhrul"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ukhrul-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Ukhrul 2026",
    description: "Digital marketing for Ukhrul homestays near Shirui Lily, horticulture traders, retailers and schools in Manipur's hills. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ukhrul-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4993099/pexels-photo-4993099.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Ukhrul Manipur for Shirui Lily tourism and hill horticulture businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Ukhrul 2026", description: "Digital marketing for Ukhrul homestays near Shirui Lily, horticulture traders, retailers and schools in Manipur's hills. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/4993099/pexels-photo-4993099.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-ukhrul-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
