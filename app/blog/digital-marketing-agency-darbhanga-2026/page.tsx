import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Darbhanga 2026",
  description: "Digital marketing for Darbhanga Mithila painting artists, AIIMS-linked healthcare, coaching institutes and SMBs. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Darbhanga", "Mithila painting marketing", "SEO Darbhanga", "AIIMS Darbhanga healthcare marketing", "Darbhanga coaching SEO"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-darbhanga-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Darbhanga 2026: Mithila Painting and Education SEO",
    description: "Digital marketing for Darbhanga Mithila painting artists, AIIMS-linked healthcare, coaching institutes and SMBs. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-darbhanga-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/10653309/pexels-photo-10653309.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Colorful traditional Mithila folk art painting with animal and nature motifs, representing Darbhanga's GI-tagged craft tradition" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Darbhanga 2026", description: "Digital marketing for Darbhanga Mithila artists, AIIMS healthcare and coaching brands. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/10653309/pexels-photo-10653309.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-darbhanga-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
