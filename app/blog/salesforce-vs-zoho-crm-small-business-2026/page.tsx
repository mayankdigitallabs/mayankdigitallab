import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Salesforce vs Zoho CRM: Which is Better? 2026",
  description: "Salesforce vs Zoho CRM compared for small business in 2026. See pricing, features & automation. Find which CRM saves you money and closes more deals.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/salesforce-vs-zoho-crm-small-business-2026",
  },
  openGraph: {
    title: "Salesforce vs Zoho CRM: Which is Better for Small Business 2026?",
    description: "Salesforce vs Zoho CRM compared for small business in 2026. Pricing, features & automation — which saves you money?",
    url: "https://www.mayankdigitallabs.in/blog/salesforce-vs-zoho-crm-small-business-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Salesforce vs Zoho CRM comparison for small business",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salesforce vs Zoho CRM: Which is Better for Small Business 2026?",
    description: "Salesforce vs Zoho CRM — pricing, features & automation compared for small business in 2026.",
    images: ["https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function SalesforceVsZohoSmallBusinessPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "salesforce-vs-zoho-crm-small-business-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
