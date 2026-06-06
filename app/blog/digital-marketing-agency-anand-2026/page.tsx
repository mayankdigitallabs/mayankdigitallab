import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Anand 2026",
  description:
    "Digital marketing agency in Anand for Amul dairy, pharma firms, and agri businesses. SEO and Google Ads to grow your Anand business in Gujarat in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-anand-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Anand 2026 - Dairy, Pharma & Agri",
    description:
      "Digital marketing agency in Anand for Amul dairy, pharma firms, and agri businesses. SEO and Google Ads to grow your Anand business in Gujarat in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-anand-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184401/pexels-photo-3184401.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Anand Gujarat — Amul dairy and pharma hub White Revolution birthplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Anand 2026 - Dairy, Pharma & Agri",
    description:
      "Digital marketing agency in Anand for Amul dairy, pharma firms, and agri businesses. SEO and Google Ads to grow your Anand business in Gujarat in 2026.",
    images: [
      "https://images.pexels.com/photos/3184401/pexels-photo-3184401.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AnandPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-anand-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
