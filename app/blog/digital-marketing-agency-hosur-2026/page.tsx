import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Hosur 2026",
  description: "Digital marketing agency in Hosur for electronics manufacturers and auto parts makers. SEO and Google Ads to grow your Hosur business in Tamil Nadu 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hosur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Hosur 2026",
    description: "Digital marketing agency in Hosur for electronics manufacturers and auto parts makers. SEO and Google Ads to grow your Hosur business in Tamil Nadu 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hosur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/2628105/pexels-photo-2628105.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Technician soldering a printed circuit board, representing Hosur's electronics manufacturing industry",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Hosur 2026",
    description: "Digital marketing agency in Hosur for electronics manufacturers and auto parts makers. SEO and Google Ads to grow your Hosur business in Tamil Nadu 2026.",
    images: ["https://images.pexels.com/photos/2628105/pexels-photo-2628105.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function HosurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-hosur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
