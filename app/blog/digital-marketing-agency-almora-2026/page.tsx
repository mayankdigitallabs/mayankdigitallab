import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Almora 2026",
  description: "Digital marketing for Almora homestays, heritage tourism operators, Bal Mithai brands and SMBs. SEO and Google Ads to grow your Almora business in 2026.",
  keywords: ["digital marketing agency Almora", "Almora homestay SEO", "Bal Mithai marketing", "Kumaon heritage tourism", "SEO Almora"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-almora-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Almora 2026: Kumaon Heritage Tourism and SMB SEO",
    description: "Digital marketing for Almora homestays, heritage tourism operators, Bal Mithai brands and SMBs. SEO and Google Ads to grow your Almora business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-almora-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/30967068/pexels-photo-30967068.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Himalayan snow peaks over a Kumaon hill town near Almora, Uttarakhand" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Almora 2026", description: "Digital marketing for Almora heritage homestays, Bal Mithai brands and Kumaon SMBs. SEO for 2026.", images: ["https://images.pexels.com/photos/30967068/pexels-photo-30967068.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-almora-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
