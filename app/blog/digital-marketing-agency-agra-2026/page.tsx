import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Agra 2026",
  description: "Digital marketing agency in Agra for Taj Mahal tourism, marble handicrafts, and leather exports. SEO and Google Ads to grow your Agra business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-agra-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Agra 2026 - Tourism Hub",
    description: "Digital marketing agency in Agra for Taj Mahal tourism, marble handicrafts, and leather exports. SEO and Google Ads to grow your Agra business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-agra-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/18722577/pexels-photo-18722577.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Agra Taj Mahal tourism marble handicrafts",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Agra 2026 - Tourism Hub",
    description: "Digital marketing agency in Agra for Taj Mahal tourism, marble handicrafts, and leather exports. SEO and Google Ads to grow your Agra business in 2026.",
    images: ["https://images.pexels.com/photos/3184354/pexels-photo-3184354.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function AgraPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-agra-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
