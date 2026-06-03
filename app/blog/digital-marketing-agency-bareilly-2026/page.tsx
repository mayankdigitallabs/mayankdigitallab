import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Bareilly 2026",
  description:
    "SEO, Google Ads & B2B marketing for Bareilly's furniture makers, Zardozi artisans & local businesses. Grow exports and reach new customers online in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bareilly-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Bareilly 2026",
    description:
      "SEO, Google Ads & B2B marketing for Bareilly's furniture makers, Zardozi artisans & local businesses. Grow exports and reach new customers online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bareilly-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184326/pexels-photo-3184326.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Bareilly - Furniture and Zardozi handicraft export growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Bareilly 2026",
    description:
      "SEO, Google Ads & B2B marketing for Bareilly's furniture makers, Zardozi artisans & local businesses. Grow exports and reach new customers online in 2026.",
    images: [
      "https://images.pexels.com/photos/3184326/pexels-photo-3184326.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingBareillyPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-bareilly-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
