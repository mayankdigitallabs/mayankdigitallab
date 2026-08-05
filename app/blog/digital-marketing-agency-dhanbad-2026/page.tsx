import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Dhanbad 2026",
  description: "Digital marketing for Dhanbad coal mining vendors, BCCL contractors, IIT-ISM coaching, and SMB brands. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Dhanbad", "BCCL vendor marketing", "IIT-ISM coaching SEO", "Dhanbad coal mining B2B", "SEO Dhanbad Jharkhand"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dhanbad-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Dhanbad 2026: Coal Capital and IIT-ISM SEO",
    description: "Digital marketing for Dhanbad coal mining vendors, BCCL contractors, IIT-ISM coaching, and SMB brands. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dhanbad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2892618/pexels-photo-2892618.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Aerial view of a large open-pit coal mine with terraced excavation, representing Dhanbad's BCCL coal mining economy" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Dhanbad 2026", description: "Digital marketing for Dhanbad BCCL vendors, IIT-ISM coaching and Coal Capital businesses. SEO for 2026.", images: ["https://images.pexels.com/photos/2892618/pexels-photo-2892618.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-dhanbad-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
