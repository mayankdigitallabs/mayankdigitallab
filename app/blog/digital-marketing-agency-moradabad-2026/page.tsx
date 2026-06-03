import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Moradabad 2026",
  description:
    "SEO & B2B marketing for Moradabad's brass handicraft exporters and metal artisans. Pital Nagri exports to 150+ countries. Grow export leads online in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-moradabad-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Moradabad 2026",
    description:
      "SEO & B2B marketing for Moradabad's brass handicraft exporters and metal artisans. Pital Nagri exports to 150+ countries. Grow export leads online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-moradabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Moradabad - Brass handicraft Pital Nagri export B2B growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Moradabad 2026",
    description:
      "SEO & B2B marketing for Moradabad's brass handicraft exporters and metal artisans. Pital Nagri exports to 150+ countries. Grow export leads online in 2026.",
    images: [
      "https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingMoradabadPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-moradabad-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
