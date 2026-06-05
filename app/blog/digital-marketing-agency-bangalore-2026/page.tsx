import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Bangalore 2026",
  description:
    "Digital marketing agency in Bangalore for IT startups, SaaS companies, and healthcare tech. SEO, LinkedIn B2B ads, and performance marketing to scale your brand in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bangalore-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bangalore 2026 - IT & SaaS",
    description:
      "Digital marketing agency in Bangalore for IT startups, SaaS companies, and healthcare tech. SEO, LinkedIn B2B ads, and performance marketing to scale your brand in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bangalore-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/2104014/pexels-photo-2104014.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Bangalore — IT startup team Koramangala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bangalore 2026 - IT & SaaS",
    description:
      "Digital marketing agency in Bangalore for IT startups, SaaS companies, and healthcare tech. SEO, LinkedIn B2B ads, and performance marketing to scale your brand in 2026.",
    images: [
      "https://images.pexels.com/photos/2104014/pexels-photo-2104014.jpeg?auto=compress&cs=tinysrgb&w=1200",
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
