import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Aligarh 2026",
  description:
    "SEO & Google Ads for Aligarh's lock manufacturers and hardware exporters. Reach international buyers and grow B2B export leads and local sales in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-aligarh-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Aligarh 2026",
    description:
      "SEO & Google Ads for Aligarh's lock manufacturers and hardware exporters. Reach international buyers and grow B2B export leads and local sales in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-aligarh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184327/pexels-photo-3184327.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Aligarh - Lock manufacturers and hardware export B2B growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Aligarh 2026",
    description:
      "SEO & Google Ads for Aligarh's lock manufacturers and hardware exporters. Reach international buyers and grow B2B export leads and local sales in 2026.",
    images: [
      "https://images.pexels.com/photos/3184327/pexels-photo-3184327.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingAligarhPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-aligarh-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
