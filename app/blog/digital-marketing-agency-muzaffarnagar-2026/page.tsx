import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Muzaffarnagar 2026",
  description:
    "SEO & Google Ads for Muzaffarnagar's sugar mills, steel manufacturers & agri-businesses. Grow B2B buyer leads and local customer base online in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-muzaffarnagar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Muzaffarnagar 2026",
    description:
      "SEO & Google Ads for Muzaffarnagar's sugar mills, steel manufacturers & agri-businesses. Grow B2B buyer leads and local customer base online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-muzaffarnagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184331/pexels-photo-3184331.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Muzaffarnagar - Sugar and steel industrial business B2B growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Muzaffarnagar 2026",
    description:
      "SEO & Google Ads for Muzaffarnagar's sugar mills, steel manufacturers & agri-businesses. Grow B2B buyer leads and local customer base online in 2026.",
    images: [
      "https://images.pexels.com/photos/3184331/pexels-photo-3184331.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingMuzaffarnagarPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-muzaffarnagar-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
