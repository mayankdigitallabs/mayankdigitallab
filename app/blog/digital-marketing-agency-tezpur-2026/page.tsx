import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Tezpur 2026",
  description: "Digital marketing for Tezpur tourism operators near Nameri and Kaziranga, retailers, hospitals and education businesses. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Tezpur", "Tezpur SEO agency", "Nameri tourism marketing", "Tezpur retail marketing", "Google Ads Tezpur"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tezpur-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Tezpur 2026",
    description: "Digital marketing for Tezpur tourism operators near Nameri and Kaziranga, retailers, hospitals and education businesses. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tezpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Tezpur Assam for tourism retail and education businesses near Nameri and Kaziranga" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Tezpur 2026", description: "Digital marketing for Tezpur tourism operators near Nameri and Kaziranga, retailers, hospitals and education businesses. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-tezpur-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
