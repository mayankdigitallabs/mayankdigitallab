import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kullu 2026",
  description: "Digital marketing for Kullu apple growers, Manali adventure operators, shawl weavers and SMBs. SEO and Google Ads to grow your Kullu business in 2026.",
  keywords: ["digital marketing agency Kullu", "Kullu apple D2C marketing", "Manali adventure SEO", "Kullu shawl ecommerce", "SEO Himachal"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kullu-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Kullu 2026: Apple Orchards, Adventure Tourism and Shawls",
    description: "Digital marketing for Kullu apple growers, Manali adventure operators, shawl weavers and SMBs. SEO and Google Ads to grow your Kullu business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kullu-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184471/pexels-photo-3184471.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Kullu Himachal Pradesh" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Kullu 2026", description: "Digital marketing for Kullu apple D2C, Manali adventure and Kullu shawl brands. SEO for 2026.", images: ["https://images.pexels.com/photos/3184471/pexels-photo-3184471.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-kullu-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
