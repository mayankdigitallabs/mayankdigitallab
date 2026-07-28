import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Churu 2026",
  description:
    "Digital marketing agency in Churu for hotels near Salasar Balaji, taxi operators, havelis and local shops. SEO and Google Ads that bring calls in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-churu-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Churu 2026",
    description:
      "Digital marketing agency in Churu for hotels near Salasar Balaji, taxi operators, havelis and local shops. SEO and Google Ads that bring calls in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-churu-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/36818394/pexels-photo-36818394.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Churu Salasar Balaji pilgrimage havelis Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Churu 2026",
    description:
      "Digital marketing agency in Churu for hotels near Salasar Balaji, taxi operators, havelis and local shops. SEO and Google Ads that bring calls in 2026.",
    images: [
      "https://images.pexels.com/photos/36818394/pexels-photo-36818394.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ChuruPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-churu-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}