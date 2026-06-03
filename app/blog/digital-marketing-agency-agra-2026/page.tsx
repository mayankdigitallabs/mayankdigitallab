import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Agra 2026",
  description:
    "SEO & Google Ads for Agra's tourism businesses, leather exporters & hotels. Rank above competitors on Google. Mayank Digital Labs - free strategy call 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-agra-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Agra 2026",
    description:
      "SEO & Google Ads for Agra's tourism businesses, leather exporters & hotels. Rank above competitors on Google. Mayank Digital Labs - free strategy call 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-agra-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184322/pexels-photo-3184322.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Agra - Tourism and leather export business growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Agra 2026",
    description:
      "SEO & Google Ads for Agra's tourism businesses, leather exporters & hotels. Rank above competitors on Google. Mayank Digital Labs - free strategy call 2026.",
    images: [
      "https://images.pexels.com/photos/3184322/pexels-photo-3184322.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingAgraPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-agra-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
