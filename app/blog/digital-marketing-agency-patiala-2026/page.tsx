import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Patiala 2026",
  description: "Digital marketing agency in Patiala for heritage tourism, Punjabi University, and food brands. SEO and Google Ads to grow your Patiala business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-patiala-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Patiala 2026 - Heritage & Tourism",
    description: "Digital marketing agency in Patiala for heritage tourism, Punjabi University, and food brands. SEO and Google Ads to grow your Patiala business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-patiala-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184346/pexels-photo-3184346.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Patiala heritage tourism and food brand marketing",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Patiala 2026 - Heritage & Tourism",
    description: "Digital marketing agency in Patiala for heritage tourism, Punjabi University, and food brands. SEO and Google Ads to grow your Patiala business in 2026.",
    images: ["https://images.pexels.com/photos/3184346/pexels-photo-3184346.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function PatialaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-patiala-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
