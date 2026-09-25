import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Diskit 2026",
  description: "Digital marketing for Diskit homestays near the sand dunes, camel safari operators, retailers and hospitals in Nubra Valley. SEO for 2026 business growth.",
  keywords: ["digital marketing agency Diskit", "Diskit SEO agency", "Nubra Valley tourism marketing", "Hunder sand dunes marketing", "Google Ads Diskit"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-diskit-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Diskit 2026",
    description: "Digital marketing for Diskit homestays near the sand dunes, camel safari operators, retailers and hospitals in Nubra Valley. SEO for 2026 business growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-diskit-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/14790156/pexels-photo-14790156.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Diskit Ladakh for Nubra Valley sand dune tourism and camel safari businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Diskit 2026", description: "Digital marketing for Diskit homestays near the sand dunes, camel safari operators, retailers and hospitals in Nubra Valley. SEO for 2026 business growth.", images: ["https://images.pexels.com/photos/14790156/pexels-photo-14790156.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-diskit-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
