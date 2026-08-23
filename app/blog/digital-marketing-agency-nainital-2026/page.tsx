import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Nainital 2026",
  description: "Digital marketing for Nainital hotels, hill tourism operators, boarding schools and SMBs. SEO and Google Ads to grow your Nainital business online in 2026.",
  keywords: ["digital marketing agency Nainital", "Nainital hotel SEO", "Kumaon tourism marketing", "Nainital boarding school SEO", "Google Ads Nainital"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nainital-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Nainital 2026: Hill Tourism Hotels and Schools SEO",
    description: "Digital marketing for Nainital hotels, hill tourism operators, boarding schools and SMBs. SEO and Google Ads to grow your Nainital business online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nainital-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184464/pexels-photo-3184464.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Nainital Uttarakhand" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Nainital 2026", description: "Digital marketing for Nainital hotels, hill tourism operators, boarding schools and SMBs. SEO and Google Ads to grow your Nainital business online in 2026.", images: ["https://images.pexels.com/photos/3184464/pexels-photo-3184464.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-nainital-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
