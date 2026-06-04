import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Sikar 2026",
  description:
    "SEO & Google Ads for Sikar's coaching institutes, Shekhawati heritage tourism, and Marwari businesses. Attract more students and local buyers online in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sikar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Sikar 2026 - Coaching & Shekhawati",
    description:
      "SEO & Google Ads for Sikar's coaching institutes, Shekhawati heritage tourism, and Marwari businesses. Attract more students and local buyers online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sikar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184340/pexels-photo-3184340.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Sikar - Shekhawati heritage coaching institute and Marwari business",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Sikar 2026 - Coaching & Shekhawati",
    description:
      "SEO & Google Ads for Sikar coaching institutes and Shekhawati heritage tourism. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184340/pexels-photo-3184340.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function SikarPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-sikar-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
