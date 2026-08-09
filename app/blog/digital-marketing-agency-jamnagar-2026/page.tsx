import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Jamnagar 2026",
  description:
    "Digital marketing agency in Jamnagar for oil refinery suppliers, brass parts exporters, and SMEs. SEO and Google Ads to grow your Jamnagar business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jamnagar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Jamnagar 2026 - Refinery & Brass",
    description:
      "Digital marketing agency in Jamnagar for oil refinery suppliers, brass parts exporters, and SMEs. SEO and Google Ads to grow your Jamnagar business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jamnagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/15970032/pexels-photo-15970032.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Large industrial oil refinery plant with pipelines and towers, representing Jamnagar's refinery-anchored economy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Jamnagar 2026 - Refinery & Brass",
    description:
      "Digital marketing agency in Jamnagar for oil refinery suppliers, brass parts exporters, and SMEs. SEO and Google Ads to grow your Jamnagar business in 2026.",
    images: [
      "https://images.pexels.com/photos/15970032/pexels-photo-15970032.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function JamnagarPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-jamnagar-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
