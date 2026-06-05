import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Muzaffarnagar 2026",
  description: "Digital marketing agency in Muzaffarnagar for sugar industry, jaggery exports, and paper mills. SEO and Google Ads to grow your Muzaffarnagar business 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-muzaffarnagar-2026",
  },
  openGraph: {
    title: "Digital Marketing Muzaffarnagar 2026 - Sugar Belt",
    description: "Digital marketing agency in Muzaffarnagar for sugar industry, jaggery exports, and paper mills. SEO and Google Ads to grow your Muzaffarnagar business 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-muzaffarnagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184362/pexels-photo-3184362.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Muzaffarnagar sugar industry UP",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Muzaffarnagar 2026 - Sugar Belt",
    description: "Digital marketing agency in Muzaffarnagar for sugar industry, jaggery exports, and paper mills. SEO and Google Ads to grow your Muzaffarnagar business 2026.",
    images: ["https://images.pexels.com/photos/3184362/pexels-photo-3184362.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function MuzaffarnagarPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-muzaffarnagar-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
