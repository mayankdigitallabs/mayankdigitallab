import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing for Clinics 2026",
  description: "Digital marketing for clinics in India helps doctors attract more patients online. Use Google My Business, SEO, and Meta Ads to grow your clinic in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-for-clinics-india",
  },
  openGraph: {
    title: "Digital Marketing Strategy for Clinics in India 2026",
    description: "Digital marketing for clinics in India helps doctors attract more patients online. Use Google My Business, SEO, and Meta Ads to grow your clinic in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-for-clinics-india",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Digital marketing for clinics in India - doctor using laptop for patient outreach",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Strategy for Clinics in India 2026",
    description: "Digital marketing for clinics in India helps doctors attract more patients online. Use Google My Business, SEO, and Meta Ads to grow your clinic in 2026.",
    images: ["https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-for-clinics-india.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
