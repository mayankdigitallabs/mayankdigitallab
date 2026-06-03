import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kanpur 2026",
  description:
    "SEO, Google Ads & B2B marketing for Kanpur's leather manufacturers, FMCG brands & businesses. Grow exports and dominate Google search results in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kanpur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Kanpur 2026",
    description:
      "SEO, Google Ads & B2B marketing for Kanpur's leather manufacturers, FMCG brands & businesses. Grow exports and dominate Google search results in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kanpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184323/pexels-photo-3184323.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Kanpur - Leather industry and manufacturing business growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Kanpur 2026",
    description:
      "SEO, Google Ads & B2B marketing for Kanpur's leather manufacturers, FMCG brands & businesses. Grow exports and dominate Google search results in 2026.",
    images: [
      "https://images.pexels.com/photos/3184323/pexels-photo-3184323.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingKanpurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-kanpur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
