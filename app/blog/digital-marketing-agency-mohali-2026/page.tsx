import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Mohali 2026",
  description: "Digital marketing agency in Mohali for IT companies, pharma firms, and real estate. SEO and Google Ads to grow your Mohali SAS Nagar business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mohali-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Mohali 2026 - IT & Pharma",
    description: "Digital marketing agency in Mohali for IT companies, pharma firms, and real estate. SEO and Google Ads to grow your Mohali SAS Nagar business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mohali-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184348/pexels-photo-3184348.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Mohali IT pharma real estate SAS Nagar Punjab",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Mohali 2026 - IT & Pharma",
    description: "Digital marketing agency in Mohali for IT companies, pharma firms, and real estate. SEO and Google Ads to grow your Mohali SAS Nagar business in 2026.",
    images: ["https://images.pexels.com/photos/3184348/pexels-photo-3184348.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function MohaliPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-mohali-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
