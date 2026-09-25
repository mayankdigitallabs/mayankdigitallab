import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Pelling 2026",
  description: "Digital marketing for Pelling hotels with Kanchenjunga views, monastery tour operators, retailers and hospitals. SEO and Google Ads for 2026 growth plan.",
  keywords: ["digital marketing agency Pelling", "Pelling SEO agency", "Kanchenjunga tourism marketing", "Pemayangtse Monastery marketing", "Google Ads Pelling"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pelling-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Pelling 2026",
    description: "Digital marketing for Pelling hotels with Kanchenjunga views, monastery tour operators, retailers and hospitals. SEO and Google Ads for 2026 growth plan.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pelling-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/11467843/pexels-photo-11467843.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Pelling Sikkim for Kanchenjunga viewpoint tourism and monastery hospitality businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Pelling 2026", description: "Digital marketing for Pelling hotels with Kanchenjunga views, monastery tour operators, retailers and hospitals. SEO and Google Ads for 2026 growth plan.", images: ["https://images.pexels.com/photos/11467843/pexels-photo-11467843.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-pelling-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
