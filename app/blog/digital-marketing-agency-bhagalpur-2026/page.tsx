import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Bhagalpur 2026",
  description: "Digital marketing for Bhagalpur silk weavers, tussar exporters, education brands and traders. SEO and Google Ads to grow your Bhagalpur business in 2026.",
  keywords: ["digital marketing agency Bhagalpur", "Bhagalpuri silk SEO", "tussar silk export marketing", "Bhagalpur Google Ads", "SEO Bhagalpur"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhagalpur-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Bhagalpur 2026: Tussar Silk and Trade SEO",
    description: "Digital marketing for Bhagalpur silk weavers, tussar exporters, education brands and traders. SEO and Google Ads to grow your Bhagalpur business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhagalpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/14695808/pexels-photo-14695808.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Weaver working silk threads on a traditional loom, representing Bhagalpur's tussar silk industry" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Bhagalpur 2026", description: "Digital marketing for Bhagalpur silk weavers, tussar exporters and trade brands. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/14695808/pexels-photo-14695808.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-bhagalpur-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
