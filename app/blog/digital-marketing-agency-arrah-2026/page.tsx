import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Arrah 2026",
  description: "Digital marketing for Arrah agricultural traders, education brands, retail and SMBs in the Bhojpur belt. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Arrah", "SEO Arrah", "Bhojpur agri trade", "Arrah coaching marketing", "Google Ads Arrah"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-arrah-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Arrah 2026: Bhojpuri Belt and Agri Trade SEO",
    description: "Digital marketing for Arrah agricultural traders, education brands, retail and SMBs in the Bhojpur belt. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-arrah-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/20217102/pexels-photo-20217102.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Workers drying rice grain at a mill in eastern India, representing Arrah's Bhojpur rice trade" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Arrah 2026", description: "Digital marketing for Arrah agri-traders, coaching and Bhojpur belt SMBs. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/20217102/pexels-photo-20217102.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-arrah-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
