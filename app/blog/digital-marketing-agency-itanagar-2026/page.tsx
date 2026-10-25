import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Itanagar 2026",
  description: "Digital marketing for Itanagar retailers, hospitals, coaching institutes and craft sellers across Arunachal Pradesh. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Itanagar", "Itanagar SEO agency", "Arunachal Pradesh digital marketing", "Itanagar retail marketing", "Google Ads Itanagar"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-itanagar-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Itanagar 2026",
    description: "Digital marketing for Itanagar retailers, hospitals, coaching institutes and craft sellers across Arunachal Pradesh. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-itanagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/39969512/pexels-photo-39969512.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Itanagar Arunachal Pradesh for retail healthcare and craft businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Itanagar 2026", description: "Digital marketing for Itanagar retailers, hospitals, coaching institutes and craft sellers across Arunachal Pradesh. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/39969512/pexels-photo-39969512.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-itanagar-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
