import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Chennai 2026",
  description:
    "Digital marketing agency in Chennai for automotive, IT/BPO, and export businesses. B2B SEO and Google Ads to generate qualified leads for Chennai industries in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-chennai-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Chennai 2026 - Auto & IT",
    description:
      "Digital marketing agency in Chennai for automotive, IT/BPO, and export businesses. B2B SEO and Google Ads to generate qualified leads for Chennai industries in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-chennai-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Chennai — automotive and IT corridor South India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Chennai 2026 - Auto & IT",
    description:
      "Digital marketing agency in Chennai for automotive, IT/BPO, and export businesses. B2B SEO and Google Ads to generate qualified leads for Chennai industries in 2026.",
    images: [
      "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ChennaiPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-chennai-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
