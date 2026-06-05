import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kota 2026",
  description:
    "Digital marketing agency in Kota for coaching institutes, chemical plants, and Kota stone exports. SEO and Google Ads to grow your Kota business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kota-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Kota 2026 - Coaching Capital",
    description:
      "Digital marketing agency in Kota for coaching institutes, chemical plants, and Kota stone exports. SEO and Google Ads to grow your Kota business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kota-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184365/pexels-photo-3184365.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Kota coaching institutes chemical industry Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Kota 2026 - Coaching Capital",
    description:
      "Digital marketing agency in Kota for coaching institutes, chemical plants, and Kota stone exports. SEO and Google Ads to grow your Kota business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184365/pexels-photo-3184365.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function KotaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-kota-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
