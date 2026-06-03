import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Salesforce to Zoho CRM Migration 2026",
  description: "Cost to migrate from Salesforce to Zoho CRM: ₹0–50K depending on data size. Step-by-step migration guide, real timeline, hidden costs & what changes after switching.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/salesforce-vs-zoho-crm-2026",
  },
  openGraph: {
    title: "Salesforce to Zoho CRM Migration: Cost & Guide 2026",
    description: "Cost to migrate from Salesforce to Zoho CRM: ₹0–50K depending on data size. Migration timeline, hidden costs & what to expect after switching.",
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
