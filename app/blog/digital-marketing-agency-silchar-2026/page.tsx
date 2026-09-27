import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Silchar 2026",
  description: "Digital marketing for Silchar tea traders, hospitals, education institutes and retailers across the Barak Valley. SEO and Google Ads for 2026 business growth.",
  keywords: ["digital marketing agency Silchar", "Silchar SEO agency", "Barak Valley digital marketing", "Silchar tea trade marketing", "Google Ads Silchar"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-silchar-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Silchar 2026: Barak Valley SEO",
    description: "Digital marketing for Silchar tea traders, hospitals, education institutes and retailers across the Barak Valley. SEO and Google Ads for 2026 business growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-silchar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1367242/pexels-photo-1367242.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Silchar Assam for Barak Valley tea trade healthcare and education businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Silchar 2026", description: "Digital marketing for Silchar tea traders, hospitals, education institutes and retailers across the Barak Valley. SEO and Google Ads for 2026 business growth.", images: ["https://images.pexels.com/photos/1367242/pexels-photo-1367242.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-silchar-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
