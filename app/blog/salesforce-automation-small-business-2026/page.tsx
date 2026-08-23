import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Salesforce Automation for SMBs 2026",
  description: "Salesforce automation for small business in 2026: what it does, real costs, top features, and whether it beats cheaper CRM alternatives. Honest review here.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/salesforce-automation-small-business-2026",
  },
  openGraph: {
    title: "Salesforce Automation for Small Business 2026",
    description: "Salesforce automation for small business in 2026: what it does, real costs, top features, and whether it beats cheaper CRM alternatives. Honest review here.",
    url: "https://www.mayankdigitallabs.in/blog/salesforce-automation-small-business-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/12903168/pexels-photo-12903168.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Salesforce automation for small business 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salesforce Automation for Small Business 2026",
    description: "Salesforce automation for small business in 2026: what it does, real costs, top features, and whether it beats cheaper CRM alternatives. Honest review here.",
    images: ["https://images.pexels.com/photos/12903168/pexels-photo-12903168.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function SalesforceAutomationSmallBusinessPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "salesforce-automation-small-business-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
