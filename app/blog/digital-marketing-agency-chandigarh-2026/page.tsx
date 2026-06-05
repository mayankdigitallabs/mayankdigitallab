import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Chandigarh 2026",
  description:
    "Digital marketing agency in Chandigarh for IT firms, education institutes, and healthcare brands. SEO, Google Ads, and social media marketing for Chandigarh businesses in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-chandigarh-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Chandigarh 2026 - IT & Education",
    description:
      "Digital marketing agency in Chandigarh for IT firms, education institutes, and healthcare brands. SEO, Google Ads, and social media marketing for Chandigarh businesses in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-chandigarh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4386338/pexels-photo-4386338.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Chandigarh — Rajiv Gandhi IT Park technology hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Chandigarh 2026 - IT & Education",
    description:
      "Digital marketing agency in Chandigarh for IT firms, education institutes, and healthcare brands. SEO, Google Ads, and social media marketing for Chandigarh businesses in 2026.",
    images: [
      "https://images.pexels.com/photos/4386338/pexels-photo-4386338.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ChandigarhPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-chandigarh-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
