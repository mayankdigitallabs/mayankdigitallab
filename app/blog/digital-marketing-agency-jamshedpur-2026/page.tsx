import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Jamshedpur 2026",
  description: "Best digital marketing agency in Jamshedpur. SEO, Google Ads, website development & AI automation for Steel City businesses. Free consultation available.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jamshedpur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Jamshedpur 2026",
    description: "Best digital marketing agency in Jamshedpur. SEO, Google Ads, website development & AI automation for Steel City businesses. Free consultation available.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jamshedpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6804258/pexels-photo-6804258.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Molten metal being poured in an active steel mill, representing Jamshedpur's Tata Steel-anchored economy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Jamshedpur 2026",
    description: "Best digital marketing agency in Jamshedpur. SEO, Google Ads, website development & AI automation for Steel City businesses. Free consultation available.",
    images: ["https://images.pexels.com/photos/6804258/pexels-photo-6804258.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function DigitalMarketingAgencyJamshedpurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-jamshedpur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
