import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Vasco 2026",
  description: "Digital marketing for Vasco da Gama shipping and port vendors, retailers, hospitals and coaching institutes near Mormugao Port. SEO and Ads for 2026 growth.",
  keywords: ["digital marketing agency Vasco da Gama", "Vasco SEO agency", "Mormugao Port marketing", "Goa shipping marketing", "Google Ads Vasco"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-vasco-da-gama-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Vasco da Gama",
    description: "Digital marketing for Vasco da Gama shipping and port vendors, retailers, hospitals and coaching institutes near Mormugao Port. SEO and Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-vasco-da-gama-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/12578935/pexels-photo-12578935.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Vasco da Gama Goa for port shipping and industrial businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Vasco 2026", description: "Digital marketing for Vasco da Gama shipping and port vendors, retailers, hospitals and coaching institutes near Mormugao Port. SEO and Ads for 2026 growth.", images: ["https://images.pexels.com/photos/12578935/pexels-photo-12578935.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-vasco-da-gama-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
