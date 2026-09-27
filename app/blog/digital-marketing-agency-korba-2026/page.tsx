import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Korba 2026",
  description: "Digital marketing for Korba power and mining ancillary vendors, retailers and hospitals near NTPC, SECL and BALCO. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Korba", "Korba SEO agency", "Korba power plant vendor marketing", "SECL ancillary marketing", "Google Ads Korba"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-korba-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Korba 2026",
    description: "Digital marketing for Korba power and mining ancillary vendors, retailers and hospitals near NTPC, SECL and BALCO. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-korba-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Korba Chhattisgarh for power plant and coal mining ancillary businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Korba 2026", description: "Digital marketing for Korba power and mining ancillary vendors, retailers and hospitals near NTPC, SECL and BALCO. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-korba-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
