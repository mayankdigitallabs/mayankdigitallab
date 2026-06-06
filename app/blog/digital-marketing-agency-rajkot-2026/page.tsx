import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Rajkot 2026",
  description:
    "Digital marketing agency in Rajkot for auto parts manufacturers, brass goods exporters, and SMEs. SEO and Google Ads to grow your Rajkot business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rajkot-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Rajkot 2026 - Auto & Brass",
    description:
      "Digital marketing agency in Rajkot for auto parts manufacturers, brass goods exporters, and SMEs. SEO and Google Ads to grow your Rajkot business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rajkot-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184396/pexels-photo-3184396.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Rajkot — auto parts brass goods manufacturing hub Gujarat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Rajkot 2026 - Auto & Brass",
    description:
      "Digital marketing agency in Rajkot for auto parts manufacturers, brass goods exporters, and SMEs. SEO and Google Ads to grow your Rajkot business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184396/pexels-photo-3184396.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function RajkotPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-rajkot-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
