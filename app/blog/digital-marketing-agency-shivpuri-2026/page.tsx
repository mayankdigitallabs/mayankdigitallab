import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Shivpuri 2026",
  description: "Digital marketing agency in Shivpuri for tourism operators, agri businesses, and local traders. SEO and Google Ads to grow your Shivpuri business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-shivpuri-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Shivpuri 2026",
    description: "Digital marketing agency in Shivpuri for tourism operators, agri businesses, and local traders. SEO and Google Ads to grow your Shivpuri business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-shivpuri-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184383/pexels-photo-3184383.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Shivpuri tourism Madhav National Park MP",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Shivpuri 2026",
    description: "Digital marketing agency in Shivpuri for tourism operators, agri businesses, and local traders. SEO and Google Ads to grow your Shivpuri business in 2026.",
    images: ["https://images.pexels.com/photos/3184383/pexels-photo-3184383.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function ShivpuriPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-shivpuri-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
