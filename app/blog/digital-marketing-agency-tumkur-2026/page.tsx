import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Tumkur 2026",
  description:
    "Digital marketing for Tumkur coconut trade, silk weaving, and agri exports. SEO, Google Ads, and lead generation for companies near Bangalore in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tumkur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Tumkur 2026 - Coconut & Agri",
    description:
      "Digital marketing for Tumkur coconut trade, silk weaving, and agri exports. SEO, Google Ads, and lead generation for companies near Bangalore in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tumkur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184412/pexels-photo-3184412.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Tumkur, coconut trade agri export Karnataka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Tumkur 2026 - Coconut & Agri",
    description:
      "Digital marketing for Tumkur coconut trade, silk weaving, and agri exports. SEO, Google Ads, and lead generation for companies near Bangalore in 2026.",
    images: [
      "https://images.pexels.com/photos/3184412/pexels-photo-3184412.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function TumkurPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-tumkur-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
