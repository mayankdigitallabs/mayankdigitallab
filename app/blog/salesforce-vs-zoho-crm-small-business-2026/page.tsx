import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Salesforce vs Zoho CRM 2026",
  description: "Salesforce vs Zoho CRM for small business 2026: compare pricing, features, and automation. Find which CRM saves you money and helps you close more deals fast.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/salesforce-vs-zoho-crm-small-business-2026",
  },
  openGraph: {
    title: "Salesforce vs Zoho CRM for Small Business 2026",
    description: "Salesforce vs Zoho CRM for small business 2026: compare pricing, features, and automation. Find which CRM saves you money and helps you close more deals fast.",
    url: "https://www.mayankdigitallabs.in/blog/salesforce-vs-zoho-crm-small-business-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4623078/pexels-photo-4623078.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Salesforce vs Zoho CRM comparison for small business",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salesforce vs Zoho CRM for Small Business 2026",
    description: "Salesforce vs Zoho CRM for small business 2026: compare pricing, features, and automation. Find which CRM saves you money and helps you close more deals fast.",
    images: ["https://images.pexels.com/photos/4623078/pexels-photo-4623078.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function SalesforceVsZohoSmallBusinessPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "salesforce-vs-zoho-crm-small-business-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
