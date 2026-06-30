import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Muzaffarpur 2026",
  description: "Digital marketing for Muzaffarpur litchi exporters, leather goods makers, dairy and SMB brands. SEO and Google Ads to grow your Muzaffarpur business in 2026.",
  keywords: ["digital marketing agency Muzaffarpur", "SEO Muzaffarpur", "Google Ads Muzaffarpur", "Shahi litchi export marketing", "Muzaffarpur leather goods SEO"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-muzaffarpur-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Muzaffarpur 2026: Litchi, Leather and Dairy SEO",
    description: "Digital marketing for Muzaffarpur litchi exporters, leather goods makers, dairy and SMB brands. SEO and Google Ads to grow your Muzaffarpur business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-muzaffarpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Muzaffarpur Bihar" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Muzaffarpur 2026", description: "Digital marketing for Muzaffarpur litchi exporters, leather makers and SMBs. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-muzaffarpur-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
