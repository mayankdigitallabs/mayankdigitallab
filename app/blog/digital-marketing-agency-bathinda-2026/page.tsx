import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bathinda 2026",
  description: "Digital marketing agency in Bathinda for cotton textiles, thermal power, and agri-business. SEO and Google Ads to grow your Bathinda business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bathinda-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bathinda 2026 - Power & Cotton",
    description: "Digital marketing agency in Bathinda for cotton textiles, thermal power, and agri-business. SEO and Google Ads to grow your Bathinda business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bathinda-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/5876444/pexels-photo-5876444.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Workers operating machinery in a cotton ginning factory, representing Bathinda's cotton belt economy",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bathinda 2026 - Power & Cotton",
    description: "Digital marketing agency in Bathinda for cotton textiles, thermal power, and agri-business. SEO and Google Ads to grow your Bathinda business in 2026.",
    images: ["https://images.pexels.com/photos/5876444/pexels-photo-5876444.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BathindaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-bathinda-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
