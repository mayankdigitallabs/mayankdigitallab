import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Palakkad 2026",
  description: "Digital marketing for Palakkad rice mills, agri produce traders and coaching centres. Local SEO and Google Ads to grow your Palakkad business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-palakkad-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Palakkad 2026",
    description: "Digital marketing for Palakkad rice mills, agri produce traders and coaching centres. Local SEO and Google Ads to grow your Palakkad business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-palakkad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/5527976/pexels-photo-5527976.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Palakkad rice mills paddy fields Kerala agri trade",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Palakkad 2026",
    description: "Digital marketing for Palakkad rice mills, agri produce traders and coaching centres. Local SEO and Google Ads to grow your Palakkad business in 2026.",
    images: ["https://images.pexels.com/photos/5527976/pexels-photo-5527976.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function PalakkadPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-palakkad-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
