import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Nongpoh 2026",
  description: "Digital marketing for Nongpoh pineapple traders, retailers, hospitals and transport businesses on the Guwahati-Shillong highway. SEO for 2026 growth plan.",
  keywords: ["digital marketing agency Nongpoh", "Nongpoh SEO agency", "Ri-Bhoi digital marketing", "Nongpoh pineapple trade marketing", "Google Ads Nongpoh"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nongpoh-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Nongpoh 2026",
    description: "Digital marketing for Nongpoh pineapple traders, retailers, hospitals and transport businesses on the Guwahati-Shillong highway. SEO for 2026 growth plan.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nongpoh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2440024/pexels-photo-2440024.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Nongpoh Meghalaya for pineapple trade retail and highway transport businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Nongpoh 2026", description: "Digital marketing for Nongpoh pineapple traders, retailers, hospitals and transport businesses on the Guwahati-Shillong highway. SEO for 2026 growth plan.", images: ["https://images.pexels.com/photos/2440024/pexels-photo-2440024.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-nongpoh-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
