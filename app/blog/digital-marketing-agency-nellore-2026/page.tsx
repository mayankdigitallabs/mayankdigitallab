import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Nellore 2026",
  description: "Digital marketing for Nellore aquaculture farms, prawn exporters, and rice traders. SEO and Google Ads to grow your Nellore business in Andhra Pradesh 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nellore-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Nellore 2026",
    description: "Digital marketing for Nellore aquaculture farms, prawn exporters, and rice traders. SEO and Google Ads to grow your Nellore business in Andhra Pradesh 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nellore-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184428/pexels-photo-3184428.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Nellore aquaculture prawn farming rice Andhra Pradesh",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Nellore 2026",
    description: "Digital marketing for Nellore aquaculture farms, prawn exporters, and rice traders. SEO and Google Ads to grow your Nellore business in Andhra Pradesh 2026.",
    images: ["https://images.pexels.com/photos/3184428/pexels-photo-3184428.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function NellorePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-nellore-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
