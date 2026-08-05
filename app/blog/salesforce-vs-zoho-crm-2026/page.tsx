import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Salesforce to Zoho CRM Migration 2026",
  description: "Salesforce vs Zoho CRM 2026: honest comparison of features, pricing, automation, and support. Find the right CRM for your business size and budget quickly.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/salesforce-vs-zoho-crm-2026",
  },
  openGraph: {
    title: "Salesforce to Zoho CRM Migration: Cost & Guide 2026",
    description: "Salesforce vs Zoho CRM 2026: honest comparison of features, pricing, automation, and support. Find the right CRM for your business size and budget quickly.",
    url: "https://www.mayankdigitallabs.in/blog/salesforce-vs-zoho-crm-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Salesforce vs Zoho CRM 2026 - business person comparing CRM tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salesforce vs Zoho CRM 2026: Full Comparison",
    description: "Salesforce vs Zoho CRM 2026: honest comparison of features, pricing, automation, and support. Find the right CRM for your business size and budget quickly.",
    images: ["https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function SalesforceVsZohoPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "salesforce-vs-zoho-crm-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
