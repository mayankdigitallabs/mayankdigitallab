import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Ponda 2026",
  description: "Digital marketing for Ponda spice plantation tours, temple-adjacent hotels, retailers and industrial businesses. SEO and Google Ads for 2026 growth plan.",
  keywords: ["digital marketing agency Ponda", "Ponda SEO agency", "Goa spice plantation marketing", "Mangeshi temple tourism marketing", "Google Ads Ponda"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ponda-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Ponda 2026",
    description: "Digital marketing for Ponda spice plantation tours, temple-adjacent hotels, retailers and industrial businesses. SEO and Google Ads for 2026 growth plan.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ponda-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/12578936/pexels-photo-12578936.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Ponda Goa for spice plantation tourism temple hospitality and industrial businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Ponda 2026", description: "Digital marketing for Ponda spice plantation tours, temple-adjacent hotels, retailers and industrial businesses. SEO and Google Ads for 2026 growth plan.", images: ["https://images.pexels.com/photos/12578936/pexels-photo-12578936.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-ponda-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
