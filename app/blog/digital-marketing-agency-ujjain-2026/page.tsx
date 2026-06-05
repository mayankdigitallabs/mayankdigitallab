import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Ujjain 2026",
  description: "Digital marketing agency in Ujjain for pilgrimage tourism, hotel operators, and textile businesses. SEO and Google Ads to grow your Ujjain business 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ujjain-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Ujjain 2026",
    description: "Digital marketing agency in Ujjain for pilgrimage tourism, hotel operators, and textile businesses. SEO and Google Ads to grow your Ujjain business 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ujjain-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184378/pexels-photo-3184378.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Ujjain Mahakaleshwar temple pilgrimage tourism hotels",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Ujjain 2026",
    description: "Digital marketing agency in Ujjain for pilgrimage tourism, hotel operators, and textile businesses. SEO and Google Ads to grow your Ujjain business 2026.",
    images: ["https://images.pexels.com/photos/3184378/pexels-photo-3184378.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function UjjainPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-ujjain-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
