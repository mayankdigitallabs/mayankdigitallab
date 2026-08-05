import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Zoho Automation Business Guide 2026",
  description: "Zoho automation business guide 2026: automate emails, invoices, and leads step by step. Save 15 plus hours per week starting today with real-world examples.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/zoho-automation-business-guide-2026",
  },
  openGraph: {
    title: "Zoho Automation for Business: Save 15+ Hours/Week 2026",
    description: "Zoho automation business guide 2026: automate emails, invoices, and leads step by step. Save 15 plus hours per week starting today with real-world examples.",
    url: "https://www.mayankdigitallabs.in/blog/zoho-automation-business-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Zoho automation for business step by step guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zoho Automation for Your Business: Step-by-Step 2026",
    description: "Zoho automation business guide 2026: automate emails, invoices, and leads step by step. Save 15 plus hours per week starting today with real-world examples.",
    images: ["https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function ZohoAutomationBusinessGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "zoho-automation-business-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
