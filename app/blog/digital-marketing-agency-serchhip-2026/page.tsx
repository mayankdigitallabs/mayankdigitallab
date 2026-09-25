import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Serchhip 2026",
  description: "Digital marketing for Serchhip homestays near Vantawng Falls, retailers, schools and hospitals in central Mizoram. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Serchhip", "Serchhip SEO agency", "Vantawng Falls tourism marketing", "Serchhip education marketing", "Google Ads Serchhip"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-serchhip-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Serchhip 2026",
    description: "Digital marketing for Serchhip homestays near Vantawng Falls, retailers, schools and hospitals in central Mizoram. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-serchhip-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/6045300/pexels-photo-6045300.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Serchhip Mizoram for waterfall tourism education and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Serchhip 2026", description: "Digital marketing for Serchhip homestays near Vantawng Falls, retailers, schools and hospitals in central Mizoram. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/6045300/pexels-photo-6045300.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-serchhip-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
