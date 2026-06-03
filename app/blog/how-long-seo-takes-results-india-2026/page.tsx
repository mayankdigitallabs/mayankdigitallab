import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How Long Does SEO Take in India 2026",
  description: "How long does SEO take in India? Month 1-3: technical fixes. Month 4-6: first rankings. Month 7-12: traffic compounds. Honest 2026 timeline with real client examples.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-long-seo-takes-results-india-2026",
  },
  openGraph: {
    title: "How Long Does SEO Take to Show Results in India 2026?",
    description: "How long does SEO take in India? Month 1-3: technical fixes. Month 4-6: first rankings. Month 7-12: traffic compounds. Honest 2026 timeline with real client examples.",
    url: "https://www.mayankdigitallabs.in/blog/how-long-seo-takes-results-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "SEO results timeline India 2026 - developer reviewing analytics on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How Long Does SEO Take to Show Results in India 2026?",
    description: "How long does SEO take in India? Month 1-3: technical fixes. Month 4-6: first rankings. Month 7-12: traffic compounds. Honest 2026 timeline with real client examples.",
    images: ["https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    creator: "@mayankdigitallabs",
  },
};

export default function HowLongSeoTakesPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "how-long-seo-takes-results-india-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
