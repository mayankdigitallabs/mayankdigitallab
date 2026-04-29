import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Why Website Not Showing on Google 2026: 9 Fixes — Mayank Digital Labs",
  description: "Website not showing on Google? Discover 9 proven reasons why Google ignores your site in 2026 — and exact fixes you can apply today to start ranking fast.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/why-website-not-showing-on-google-2026",
  },
  openGraph: {
    title: "Why Your Website is Not Showing on Google 2026: 9 Real Reasons + Fixes",
    description: "Website not showing on Google? Discover 9 proven reasons why Google ignores your site in 2026 — and exact fixes you can apply today to start ranking fast.",
    url: "https://www.mayankdigitallabs.in/blog/why-website-not-showing-on-google-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "website not showing on google — laptop displaying Google search results",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Your Website is Not Showing on Google 2026: 9 Real Reasons + Fixes",
    description: "Website not showing on Google? 9 proven reasons + exact fixes. Apply today.",
    images: ["https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WhyWebsiteNotShowingOnGooglePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "why-website-not-showing-on-google-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
