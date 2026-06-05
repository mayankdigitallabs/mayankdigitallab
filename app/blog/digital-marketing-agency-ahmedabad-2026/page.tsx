import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Ahmedabad 2026",
  description:
    "Digital marketing agency in Ahmedabad for diamond traders, textile exporters, and pharma companies. B2B SEO and Google Ads to grow your Ahmedabad business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ahmedabad-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Ahmedabad 2026 - Diamonds & Trade",
    description:
      "Digital marketing agency in Ahmedabad for diamond traders, textile exporters, and pharma companies. B2B SEO and Google Ads to grow your Ahmedabad business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ahmedabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3659683/pexels-photo-3659683.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Ahmedabad — diamond trade textile export hub Gujarat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Ahmedabad 2026 - Diamonds & Trade",
    description:
      "Digital marketing agency in Ahmedabad for diamond traders, textile exporters, and pharma companies. B2B SEO and Google Ads to grow your Ahmedabad business in 2026.",
    images: [
      "https://images.pexels.com/photos/3659683/pexels-photo-3659683.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AhmedabadPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-ahmedabad-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
