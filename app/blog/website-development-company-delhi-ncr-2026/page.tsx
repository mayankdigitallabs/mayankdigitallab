import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website Development Company Delhi NCR",
  description: "Looking for the best website development company in Delhi NCR? Discover what to check before hiring, top services offered, and how to get results in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/website-development-company-delhi-ncr-2026",
  },
  openGraph: {
    title: "Best Website Development Company in Delhi NCR 2026",
    description: "Find the best website development company in Delhi NCR. What to check, top services, and how to get results in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/website-development-company-delhi-ncr-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Website development company Delhi NCR - developer working on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Website Development Company in Delhi NCR 2026",
    description: "Find the right website development company in Delhi NCR. Tips, checklist, and what to expect in 2026.",
    images: ["https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WebsiteDevelopmentCompanyDelhiNCRPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "website-development-company-delhi-ncr-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
