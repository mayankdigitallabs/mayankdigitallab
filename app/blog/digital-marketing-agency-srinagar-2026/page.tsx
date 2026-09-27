import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Srinagar 2026",
  description: "Digital marketing for Srinagar houseboats near Dal Lake, Kashmiri shawl and carpet sellers, retailers and hospitals. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Srinagar", "Srinagar SEO agency", "Kashmir houseboat marketing", "Kashmiri shawl marketing", "Google Ads Srinagar"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-srinagar-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Srinagar 2026",
    description: "Digital marketing for Srinagar houseboats near Dal Lake, Kashmiri shawl and carpet sellers, retailers and hospitals. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-srinagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/13689043/pexels-photo-13689043.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Srinagar Kashmir for houseboat tourism handicraft and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Srinagar 2026", description: "Digital marketing for Srinagar houseboats near Dal Lake, Kashmiri shawl and carpet sellers, retailers and hospitals. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/13689043/pexels-photo-13689043.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-srinagar-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
