import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Ahmedabad 2026 — Mayank Digital Labs",
  description:
    "SEO & Google Ads for Ahmedabad's textile, diamond, pharma, and D2C brands. Rank #1 in Gujarat's business capital, attract real leads, and grow online in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ahmedabad-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Ahmedabad 2026",
    description:
      "SEO & Google Ads for Ahmedabad's textile, diamond, pharma, and D2C brands. Rank #1 in Gujarat's business capital, attract real leads, and grow online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ahmedabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184318/pexels-photo-3184318.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency ahmedabad — Gujarat business team growing textiles and D2C brands online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Ahmedabad 2026",
    description:
      "Top digital marketing agency in Ahmedabad for SEO, Google Ads & AI automation. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184318/pexels-photo-3184318.jpeg?auto=compress&cs=tinysrgb&w=1200",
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
