import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Salesforce vs Zoho CRM 2026: Which One is Better for Your Business?",
  description: "Salesforce vs Zoho CRM 2026: honest comparison of features, pricing, automation & support. Find the right CRM for your business size and budget.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/salesforce-vs-zoho-crm-2026",
  },
  openGraph: {
    title: "Salesforce vs Zoho CRM 2026: Which One is Better for Your Business?",
    description: "Salesforce vs Zoho CRM 2026 — honest comparison of price, features, automation & support. Find which CRM wins for your business size and budget.",
    url: "https://www.mayankdigitallabs.in/blog/salesforce-vs-zoho-crm-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Salesforce vs Zoho CRM 2026 — business person comparing CRM tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salesforce vs Zoho CRM 2026: Full Comparison",
    description: "Salesforce vs Zoho CRM: price, features, automation, and which is better for small business vs enterprise in 2026.",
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
