import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Faridabad 2026",
  description: "Digital marketing agency in Faridabad for auto parts manufacturing, NCR industrial exports, and real estate. SEO and Google Ads for Faridabad businesses 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-faridabad-2026",
  },
  openGraph: {
    title: "Digital Marketing Faridabad 2026 - NCR Industrial Hub",
    description: "Digital marketing agency in Faridabad for auto parts manufacturing, NCR industrial exports, and real estate. SEO and Google Ads for Faridabad businesses 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-faridabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/29224559/pexels-photo-29224559.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Faridabad NCR industrial manufacturing Haryana",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Faridabad 2026 - NCR Industrial Hub",
    description: "Digital marketing agency in Faridabad for auto parts manufacturing, NCR industrial exports, and real estate. SEO and Google Ads for Faridabad businesses 2026.",
    images: ["https://images.pexels.com/photos/29224559/pexels-photo-29224559.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function FaridabadPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-faridabad-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
