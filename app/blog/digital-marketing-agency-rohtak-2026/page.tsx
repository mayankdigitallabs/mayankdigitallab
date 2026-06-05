import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Rohtak 2026",
  description: "Digital marketing agency in Rohtak for healthcare, education institutes, and NCR businesses. SEO and Google Ads to grow your Rohtak Haryana business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rohtak-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Rohtak 2026 - Healthcare & NCR",
    description: "Digital marketing agency in Rohtak for healthcare, education institutes, and NCR businesses. SEO and Google Ads to grow your Rohtak Haryana business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rohtak-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184351/pexels-photo-3184351.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Rohtak AIIMS healthcare and education Haryana",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Rohtak 2026 - Healthcare & NCR",
    description: "Digital marketing agency in Rohtak for healthcare, education institutes, and NCR businesses. SEO and Google Ads to grow your Rohtak Haryana business in 2026.",
    images: ["https://images.pexels.com/photos/3184351/pexels-photo-3184351.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function RohtakPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-rohtak-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
