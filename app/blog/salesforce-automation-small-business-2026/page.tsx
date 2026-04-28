import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Salesforce Automation for Small Business 2026",
  description: "Salesforce automation for small business explained in 2026. Learn what it does, real costs, top features & if it's worth it vs cheaper alternatives.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/salesforce-automation-small-business-2026",
  },
  openGraph: {
    title: "Salesforce Automation for Small Business: What You Need to Know 2026",
    description: "Salesforce automation for small business — real costs, features & honest verdict for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/salesforce-automation-small-business-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Salesforce automation for small business 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salesforce Automation for Small Business 2026",
    description: "Is Salesforce automation worth it for small business in 2026? Real costs, features & alternatives.",
    images: ["https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function SalesforceAutomationSmallBusinessPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "salesforce-automation-small-business-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
