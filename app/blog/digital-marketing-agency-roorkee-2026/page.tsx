import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Roorkee 2026",
  description: "Digital marketing for Roorkee IIT-adjacent businesses, engineering coaching, defence vendors and SMBs. SEO and Google Ads to grow your Roorkee business.",
  keywords: ["digital marketing agency Roorkee", "IIT Roorkee coaching SEO", "Roorkee defence vendor", "SEO Roorkee", "Google Ads Uttarakhand"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-roorkee-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Roorkee 2026: IIT Town and Engineering SEO",
    description: "Digital marketing for Roorkee IIT-adjacent businesses, engineering coaching, defence vendors and SMBs. SEO and Google Ads to grow your Roorkee business.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-roorkee-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184466/pexels-photo-3184466.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Roorkee Uttarakhand" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Roorkee 2026", description: "Digital marketing for Roorkee IIT-adjacent businesses, engineering coaching, defence vendors and SMBs. SEO and Google Ads to grow your Roorkee business.", images: ["https://images.pexels.com/photos/3184466/pexels-photo-3184466.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-roorkee-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
