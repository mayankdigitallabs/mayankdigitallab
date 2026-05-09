import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Hostinger Affiliate Marketing 2026: Commission, Steps & Strategy",
  description: "Hostinger affiliate marketing guide 2026: commission structure, setup steps, content strategy, and traffic tips to start earning as a beginner.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-to-do-affiliate-marketing-with-hostinger-2026",
  },
  openGraph: {
    title: "Hostinger Affiliate Marketing 2026: Commission, Steps & Strategy",
    description: "Hostinger affiliate marketing guide 2026: commission structure, setup steps, content strategy, and traffic tips to start earning as a beginner.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-do-affiliate-marketing-with-hostinger-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Hostinger affiliate marketing: earn passive income promoting web hosting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hostinger Affiliate Marketing 2026: Commission, Steps & Strategy",
    description: "Hostinger affiliate marketing guide 2026: commission structure, setup steps, content strategy, and traffic tips to start earning as a beginner.",
    images: ["https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "how-to-do-affiliate-marketing-with-hostinger-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
