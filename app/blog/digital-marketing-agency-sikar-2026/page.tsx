import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Sikar 2026",
  description:
    "Digital marketing agency in Sikar for Shekhawati haveli tourism, coaching institutes, and jewellery trading. SEO and Google Ads to grow your Sikar business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sikar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Sikar 2026 - Shekhawati Region",
    description:
      "Digital marketing agency in Sikar for Shekhawati haveli tourism, coaching institutes, and jewellery trading. SEO and Google Ads to grow your Sikar business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sikar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184371/pexels-photo-3184371.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Sikar Shekhawati haveli tourism coaching jewellery Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Sikar 2026 - Shekhawati Region",
    description:
      "Digital marketing agency in Sikar for Shekhawati haveli tourism, coaching institutes, and jewellery trading. SEO and Google Ads to grow your Sikar business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184371/pexels-photo-3184371.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function SikarPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-sikar-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
