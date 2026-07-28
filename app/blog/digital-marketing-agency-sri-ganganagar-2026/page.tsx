import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Sri Ganganagar 2026",
  description:
    "Digital marketing agency in Sri Ganganagar for agri traders, guar gum exporters, mandi firms and local shops. SEO, Google Ads and WhatsApp help in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sri-ganganagar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Sri Ganganagar 2026",
    description:
      "Digital marketing agency in Sri Ganganagar for agri traders, guar gum exporters, mandi firms and local shops. SEO, Google Ads and WhatsApp help in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sri-ganganagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/20445181/pexels-photo-20445181.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Sri Ganganagar agri trade guar gum kinnow export Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Sri Ganganagar 2026",
    description:
      "Digital marketing agency in Sri Ganganagar for agri traders, guar gum exporters, mandi firms and local shops. SEO, Google Ads and WhatsApp help in 2026.",
    images: [
      "https://images.pexels.com/photos/20445181/pexels-photo-20445181.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function SriGanganagarPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-sri-ganganagar-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
