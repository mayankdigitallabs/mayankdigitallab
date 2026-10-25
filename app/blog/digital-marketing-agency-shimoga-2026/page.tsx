import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Shimoga 2026",
  description:
    "Digital marketing for Shimoga timber, coffee, cardamom and paper mill businesses. SEO, Google Ads and social media marketing for Shivamogga companies in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-shimoga-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Shimoga 2026 - Timber & Coffee",
    description:
      "Digital marketing for Shimoga timber, coffee, cardamom and paper mill businesses. SEO, Google Ads and social media marketing for Shivamogga companies in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-shimoga-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/33250485/pexels-photo-33250485.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Shimoga, plantation landscape Shivamogga Karnataka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Shimoga 2026 - Timber & Coffee",
    description:
      "Digital marketing for Shimoga timber, coffee, cardamom and paper mill businesses. SEO, Google Ads and social media marketing for Shivamogga companies in 2026.",
    images: [
      "https://images.pexels.com/photos/33250485/pexels-photo-33250485.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ShimogaPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-shimoga-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
