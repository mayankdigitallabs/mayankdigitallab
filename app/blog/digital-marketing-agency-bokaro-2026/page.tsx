import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bokaro 2026",
  description: "Digital marketing agency in Bokaro Steel City. SEO, website development, Google Ads & AI automation for local businesses in Bokaro, Jharkhand. Call now.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bokaro-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Bokaro 2026",
    description: "Digital marketing agency in Bokaro Steel City. SEO, website development, Google Ads & AI automation for local businesses in Bokaro, Jharkhand. Call now.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bokaro-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3736110/pexels-photo-3736110.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Workers managing molten metal at a steel plant, representing Bokaro's SAIL Steel City economy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Bokaro 2026",
    description: "Digital marketing agency in Bokaro Steel City. SEO, website development, Google Ads & AI automation for local businesses in Bokaro, Jharkhand. Call now.",
    images: ["https://images.pexels.com/photos/3736110/pexels-photo-3736110.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function DigitalMarketingAgencyBokaroPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-bokaro-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
