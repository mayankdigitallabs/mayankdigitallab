import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bilaspur 2026",
  description: "Digital marketing for Bilaspur law firms, coal traders, hospitals and retail near the High Court and SECR headquarters. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Bilaspur", "Bilaspur SEO agency", "Bilaspur law firm marketing", "Bilaspur High Court SEO", "Google Ads Bilaspur"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bilaspur-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Bilaspur 2026",
    description: "Digital marketing for Bilaspur law firms, coal traders, hospitals and retail near the High Court and SECR headquarters. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bilaspur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1119796/pexels-photo-1119796.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Bilaspur Chhattisgarh for law firms coal traders and South East Central Railway vendors" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Bilaspur 2026", description: "Digital marketing for Bilaspur law firms, coal traders, hospitals and retail near the High Court and SECR headquarters. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/1119796/pexels-photo-1119796.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-bilaspur-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
