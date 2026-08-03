import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Amritsar 2026",
  description:
    "Digital marketing agency in Amritsar for Golden Temple tourism, NRI-focused brands, and textile businesses. SEO and Google Ads to reach international visitors in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-amritsar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Amritsar 2026 - Tourism & NRI",
    description:
      "Digital marketing agency in Amritsar for Golden Temple tourism, NRI-focused brands, and textile businesses. SEO and Google Ads to reach international visitors in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-amritsar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/10456959/pexels-photo-10456959.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "The Golden Temple in Amritsar illuminated at night, reflected in the sarovar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Amritsar 2026 - Tourism & NRI",
    description:
      "Digital marketing agency in Amritsar for Golden Temple tourism, NRI-focused brands, and textile businesses. SEO and Google Ads to reach international visitors in 2026.",
    images: [
      "https://images.pexels.com/photos/10456959/pexels-photo-10456959.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AmritsarPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-amritsar-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
