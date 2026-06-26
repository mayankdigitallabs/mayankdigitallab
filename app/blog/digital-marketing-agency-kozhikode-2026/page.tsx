import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Kozhikode 2026",
  description: "Digital marketing for Kozhikode spice exporters, halwa makers, and Malabar Coast beach hotels. SEO and Google Ads to grow your Kozhikode business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kozhikode-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Kozhikode 2026",
    description: "Digital marketing for Kozhikode spice exporters, halwa makers, and Malabar Coast beach hotels. SEO and Google Ads to grow your Kozhikode business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kozhikode-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184436/pexels-photo-3184436.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Kozhikode spice exporters halwa makers Malabar Coast Kerala",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Kozhikode 2026",
    description: "Digital marketing for Kozhikode spice exporters, halwa makers, and Malabar Coast beach hotels. SEO and Google Ads to grow your Kozhikode business in 2026.",
    images: ["https://images.pexels.com/photos/3184436/pexels-photo-3184436.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function KozhikodePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-kozhikode-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
