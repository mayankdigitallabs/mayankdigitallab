import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Landing Page Design Delhi 2026",
  description: "Need landing page design in Delhi? Learn what makes a high-converting landing page, how much it costs, and how to get one built fast in 2026. Get started.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/landing-page-design-delhi-2026",
  },
  openGraph: {
    title: "Landing Page Design in Delhi 2026 - High-Converting Guide",
    description: "Need landing page design in Delhi? Learn what makes a high-converting landing page, how much it costs, and how to get one built fast in 2026. Get started.",
    url: "https://www.mayankdigitallabs.in/blog/landing-page-design-delhi-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3945363/pexels-photo-3945363.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Landing page design Delhi - team reviewing conversion page on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Landing Page Design Delhi 2026 - High-Converting Guide",
    description: "Need landing page design in Delhi? Learn what makes a high-converting landing page, how much it costs, and how to get one built fast in 2026. Get started.",
    images: ["https://images.pexels.com/photos/3945363/pexels-photo-3945363.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function LandingPageDesignDelhiPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "landing-page-design-delhi-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
