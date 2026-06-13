import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Gurugram",
  description:
    "Looking for a digital marketing agency in Gurugram? This complete buyer's guide covers what to look for, what to pay, and how to measure real results in 2026.",
  keywords: [
    "digital marketing agency gurugram",
    "digital marketing company gurugram",
    "best digital marketing agency gurugram",
    "online marketing agency gurugram",
    "digital marketing services gurugram",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gurugram-buyers-guide",
  },
  openGraph: {
    title:
      "Digital Marketing Agency in Gurugram: Complete 2026 Buyer's Guide",
    description:
      "Looking for a digital marketing agency in Gurugram? This complete buyer's guide covers what to look for, what to pay, and how to measure real results in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gurugram-buyers-guide",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6476258/pexels-photo-6476258.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Gurugram team comparing digital marketing agency options on laptops with charts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Gurugram: 2026 Buyer's Guide",
    description:
      "Looking for a digital marketing agency in Gurugram? This complete buyer's guide covers what to look for, what to pay, and how to measure real results in 2026.",
    images: [
      "https://images.pexels.com/photos/6476258/pexels-photo-6476258.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-gurugram-buyers-guide.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
