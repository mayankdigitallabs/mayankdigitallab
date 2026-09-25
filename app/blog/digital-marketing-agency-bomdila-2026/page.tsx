import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bomdila 2026",
  description: "Digital marketing for Bomdila apple and kiwi orchards, homestays on the Tawang route, retailers and hospitals. SEO and Google Ads for 2026 growth plans.",
  keywords: ["digital marketing agency Bomdila", "Bomdila SEO agency", "Bomdila orchard marketing", "West Kameng digital marketing", "Google Ads Bomdila"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bomdila-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Bomdila 2026",
    description: "Digital marketing for Bomdila apple and kiwi orchards, homestays on the Tawang route, retailers and hospitals. SEO and Google Ads for 2026 growth plans.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bomdila-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/10346736/pexels-photo-10346736.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Bomdila Arunachal Pradesh for apple kiwi orchard and gateway tourism businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Bomdila 2026", description: "Digital marketing for Bomdila apple and kiwi orchards, homestays on the Tawang route, retailers and hospitals. SEO and Google Ads for 2026 growth plans.", images: ["https://images.pexels.com/photos/10346736/pexels-photo-10346736.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-bomdila-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
