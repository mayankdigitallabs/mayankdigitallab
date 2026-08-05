import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Giridih 2026",
  description: "Digital marketing for Giridih coal vendors, mica traders, Shikharji Jain pilgrimage operators and SMBs. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Giridih", "Shikharji pilgrimage marketing", "Giridih coal vendor B2B", "Parasnath Hill tourism", "SEO Giridih"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-giridih-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Giridih 2026: Coal, Mica and Shikharji SEO",
    description: "Digital marketing for Giridih coal vendors, mica traders, Shikharji Jain pilgrimage operators and SMBs. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-giridih-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/26613224/pexels-photo-26613224.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Ornate white marble Jain temple, representing the Jain pilgrimage tradition central to Giridih's Shikharji economy" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Giridih 2026", description: "Digital marketing for Giridih coal vendors, mica traders and Shikharji pilgrimage operators. SEO for 2026.", images: ["https://images.pexels.com/photos/26613224/pexels-photo-26613224.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-giridih-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
