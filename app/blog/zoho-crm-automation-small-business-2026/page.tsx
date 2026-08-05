import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Zoho CRM Automation Small Business 2026",
  description: "Zoho CRM automation for small business 2026: set up workflows, auto-follow-ups, and save 10 plus hours per week. Step-by-step guide for absolute beginners.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/zoho-crm-automation-small-business-2026",
  },
  openGraph: {
    title: "Zoho CRM Automation for Small Business 2026",
    description: "Zoho CRM automation for small business 2026: set up workflows, auto-follow-ups, and save 10 plus hours per week. Step-by-step guide for absolute beginners.",
    url: "https://www.mayankdigitallabs.in/blog/zoho-crm-automation-small-business-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Zoho CRM automation for small business - team working on CRM dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zoho CRM Automation for Small Business 2026",
    description: "Zoho CRM automation for small business 2026: set up workflows, auto-follow-ups, and save 10 plus hours per week. Step-by-step guide for absolute beginners.",
    images: ["https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function ZohoCrmAutomationPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "zoho-crm-automation-small-business-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
