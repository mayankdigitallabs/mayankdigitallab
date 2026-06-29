import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Social Media Marketing Agency Gurugram",
  description:
    "Looking for a social media marketing agency in Gurugram? Learn how Instagram and LinkedIn strategies build brand authority and generate real leads in 2026.",
  keywords: [
    "social media marketing agency gurugram",
    "instagram marketing gurugram",
    "linkedin marketing gurugram",
    "social media company gurugram",
    "social media management gurugram",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/social-media-marketing-agency-gurugram-guide",
  },
  openGraph: {
    title:
      "Social Media Marketing in Gurugram: Instagram & LinkedIn",
    description:
      "Looking for a social media marketing agency in Gurugram? Learn how Instagram and LinkedIn strategies build brand authority and generate real leads in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/social-media-marketing-agency-gurugram-guide",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/15406294/pexels-photo-15406294.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Smartphone showing Instagram and LinkedIn social media apps, Gurugram social media marketing agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Media Marketing Agency Gurugram 2026",
    description:
      "Looking for a social media marketing agency in Gurugram? Learn how Instagram and LinkedIn strategies build brand authority and generate real leads in 2026.",
    images: [
      "https://images.pexels.com/photos/15406294/pexels-photo-15406294.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "social-media-marketing-agency-gurugram-guide.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
