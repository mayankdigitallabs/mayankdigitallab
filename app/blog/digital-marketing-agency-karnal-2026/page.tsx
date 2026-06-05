import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Karnal 2026",
  description: "Digital marketing agency in Karnal for dairy businesses, basmati rice exporters, and food processing. SEO and Google Ads to grow your Karnal business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-karnal-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Karnal 2026 - Dairy & Basmati",
    description: "Digital marketing agency in Karnal for dairy businesses, basmati rice exporters, and food processing. SEO and Google Ads to grow your Karnal business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-karnal-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184353/pexels-photo-3184353.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Karnal dairy and basmati rice export Haryana",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Karnal 2026 - Dairy & Basmati",
    description: "Digital marketing agency in Karnal for dairy businesses, basmati rice exporters, and food processing. SEO and Google Ads to grow your Karnal business in 2026.",
    images: ["https://images.pexels.com/photos/3184353/pexels-photo-3184353.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function KarnalPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-karnal-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
