import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Zoho CRM Automation for Small Business 2026: Step-by-Step Guide",
  description: "Learn how Zoho CRM automation helps small businesses save time, follow up faster, and close more deals in 2026. Step-by-step guide with real examples.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/zoho-crm-automation-small-business-2026",
  },
  openGraph: {
    title: "Zoho CRM Automation for Small Business 2026: Step-by-Step Guide",
    description: "How to set up Zoho CRM automation for your small business in 2026. Save 10+ hours/week with workflows, triggers, and AI tools — explained simply.",
    url: "https://www.mayankdigitallabs.in/blog/zoho-crm-automation-small-business-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Zoho CRM automation for small business — team working on CRM dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zoho CRM Automation for Small Business 2026",
    description: "Set up Zoho CRM automation for your small business. Save hours every week with workflows and triggers — beginner guide 2026.",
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
