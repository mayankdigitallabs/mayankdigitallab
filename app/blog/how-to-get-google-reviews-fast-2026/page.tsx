import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Get Google Reviews Fast 2026: 8 Proven Methods — Mayank Digital Labs",
  description: "Get more Google reviews fast in 2026. 8 proven strategies to collect 5-star reviews, boost local SEO, and build trust — without paying or begging customers.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-to-get-google-reviews-fast-2026",
  },
  openGraph: {
    title: "How to Get Google Reviews Fast for Your Business 2026: 8 Proven Methods",
    description: "Get more Google reviews fast in 2026. 8 proven strategies to collect 5-star reviews, boost local SEO, and build trust — without paying or begging customers.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-get-google-reviews-fast-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184286/pexels-photo-3184286.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "how to get google reviews fast — team celebrating positive customer feedback",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Get Google Reviews Fast 2026: 8 Proven Methods",
    description: "8 proven strategies to collect 5-star Google reviews fast in 2026. Boost local SEO without paying.",
    images: ["https://images.pexels.com/photos/3184286/pexels-photo-3184286.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function HowToGetGoogleReviewsFastPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "how-to-get-google-reviews-fast-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
