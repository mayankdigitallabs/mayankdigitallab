import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Bangalore 2026 — Mayank Digital Labs",
  description:
    "SEO & Google Ads for Bangalore's startups, SaaS companies, and IT firms. Rank #1 in India's Silicon Valley, drive real leads, and scale faster online in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bangalore-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Bangalore 2026",
    description:
      "SEO & Google Ads for Bangalore's startups, SaaS companies, and IT firms. Rank #1 in India's Silicon Valley, drive real leads, and scale faster online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bangalore-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184297/pexels-photo-3184297.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency bangalore — tech startup team working on digital campaigns",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Bangalore 2026",
    description:
      "Top digital marketing agency in Bangalore for SEO, Google Ads & AI automation. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184297/pexels-photo-3184297.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BangalorePage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-bangalore-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
