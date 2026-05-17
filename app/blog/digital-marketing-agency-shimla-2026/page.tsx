import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Shimla 2026 — Mayank Digital Labs",
  description:
    "Digital marketing agency in Shimla for hotels, tour operators & local businesses. SEO, Google Ads & website design to rank in Shimla searches in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-shimla-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Shimla 2026",
    description:
      "Digital marketing agency in Shimla for hotels, tour operators & local businesses. SEO, Google Ads & website design to rank in Shimla searches in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-shimla-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/5238342/pexels-photo-5238342.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Shimla — Christ Church Mall Road Shimla Himachal Pradesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Shimla 2026",
    description:
      "Digital marketing agency in Shimla for hotels, tour operators & local businesses. SEO, Google Ads & website design to rank in Shimla searches in 2026.",
    images: [
      "https://images.pexels.com/photos/5238342/pexels-photo-5238342.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingShimlaPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-shimla-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
