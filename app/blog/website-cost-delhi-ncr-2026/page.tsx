import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website Cost Delhi NCR 2026",
  description: "What does a website cost in Delhi NCR in 2026? Full price breakdown for basic sites, e-commerce, and custom apps. Know exactly what to budget before hiring.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/website-cost-delhi-ncr-2026",
  },
  openGraph: {
    title: "Website Cost in Delhi NCR 2026 - Complete Price Breakdown",
    description: "What does a website cost in Delhi NCR in 2026? Full price breakdown for basic sites, e-commerce, and custom apps. Know exactly what to budget before hiring.",
    url: "https://www.mayankdigitallabs.in/blog/website-cost-delhi-ncr-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Website cost Delhi NCR 2026 - pricing and budget planning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Cost Delhi NCR 2026 - Complete Price Breakdown",
    description: "What does a website cost in Delhi NCR in 2026? Full price breakdown for basic sites, e-commerce, and custom apps. Know exactly what to budget before hiring.",
    images: ["https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WebsiteCostDelhiNCRPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "website-cost-delhi-ncr-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
