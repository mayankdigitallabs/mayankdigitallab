import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Mangalore 2026",
  description:
    "Digital marketing agency in Mangalore for cashew exporters, port businesses, and IT firms. SEO and Google Ads to grow your Mangalore business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mangalore-2026",
  },
  openGraph: {
    title: "Digital Marketing Mangalore 2026 - Cashew, Port & IT",
    description:
      "Digital marketing agency in Mangalore for cashew exporters, port businesses, and IT firms. SEO and Google Ads to grow your Mangalore business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mangalore-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184407/pexels-photo-3184407.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Mangalore Karnataka, cashew export and port trade city",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Mangalore 2026 - Cashew, Port & IT",
    description:
      "Digital marketing agency in Mangalore for cashew exporters, port businesses, and IT firms. SEO and Google Ads to grow your Mangalore business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184407/pexels-photo-3184407.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function MangalorePage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-mangalore-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
