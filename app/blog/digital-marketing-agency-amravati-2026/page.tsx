import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Amravati 2026",
  description: "Digital marketing agency in Amravati for cotton traders, Ambadevi Temple tourism and agri businesses. SEO, Google Ads and marketing automation in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-amravati-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Amravati 2026: SEO & Google Ads",
    description: "Digital marketing agency in Amravati for cotton traders, Ambadevi Temple tourism and agri businesses. SEO, Google Ads and marketing automation in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-amravati-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/30243795/pexels-photo-30243795.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Stack of folded cotton fabrics, representing Amravati's chaddar bedsheet textile mills",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Amravati 2026: SEO & Google Ads",
    description: "Digital marketing agency in Amravati for cotton traders, Ambadevi Temple tourism and agri businesses. SEO, Google Ads and marketing automation in 2026.",
    images: ["https://images.pexels.com/photos/30243795/pexels-photo-30243795.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function AmravatiPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-amravati-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
