import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Jalgaon 2026",
  description: "Digital marketing agency in Jalgaon for banana exporters, gold traders, Ajanta Caves tourism and agri businesses. SEO, Google Ads, and web development in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jalgaon-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Jalgaon 2026",
    description: "Digital marketing agency in Jalgaon for banana exporters, gold traders, Ajanta Caves tourism and agri businesses. SEO, Google Ads, and web development in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jalgaon-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/15876349/pexels-photo-15876349.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Dense green banana plantation, representing Jalgaon's role as Maharashtra's leading banana-producing district",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Jalgaon 2026",
    description: "Digital marketing agency in Jalgaon for banana exporters, gold traders, Ajanta Caves tourism and agri businesses. SEO, Google Ads, and web development in 2026.",
    images: ["https://images.pexels.com/photos/15876349/pexels-photo-15876349.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function JalgaonPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-jalgaon-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
