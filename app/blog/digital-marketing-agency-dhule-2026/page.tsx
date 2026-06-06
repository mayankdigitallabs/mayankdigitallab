import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Dhule 2026",
  description: "Digital marketing agency in Dhule for textile, hosiery, dal mill, and NH3 trade corridor businesses. SEO, Google Ads, and web development for Dhule in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dhule-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Dhule 2026",
    description: "Digital marketing agency in Dhule for textile, hosiery, dal mill, and NH3 trade corridor businesses. SEO, Google Ads, and web development for Dhule in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dhule-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184391/pexels-photo-3184391.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Dhule textile hosiery dal mill NH3 trade",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Dhule 2026",
    description: "Digital marketing agency in Dhule for textile, hosiery, dal mill, and NH3 trade corridor businesses. SEO, Google Ads, and web development for Dhule in 2026.",
    images: ["https://images.pexels.com/photos/3184391/pexels-photo-3184391.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function DhulePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-dhule-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
