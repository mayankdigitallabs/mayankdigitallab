import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "CRM Automation India 2026",
  description:
    "Are you losing leads because of slow follow-ups? Learn how CRM automation works for Indian businesses, what tools to use, and how to set it up affordably.",
  keywords: [
    "crm automation india",
    "crm automation for small business india",
    "automated crm india",
    "lead management automation india",
    "crm setup india 2026",
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/crm-automation-india-guide",
  },
  openGraph: {
    title: "CRM Automation for Indian Businesses: Stop Losing Leads in 2026",
    description:
      "Are you losing leads because of slow follow-ups? Learn how CRM automation works for Indian businesses, what tools to use, and how to set it up affordably.",
    url: "https://www.mayankdigitallabs.in/blog/crm-automation-india-guide",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6016350/pexels-photo-6016350.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "CRM automation India: business team reviewing sales pipeline graphs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CRM Automation for Indian Businesses: Stop Losing Leads in 2026",
    description:
      "How CRM automation works for Indian businesses, the best tools, costs, and how to set it up affordably without losing more leads.",
    images: [
      "https://images.pexels.com/photos/6016350/pexels-photo-6016350.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function CrmAutomationIndiaGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "crm-automation-india-guide.html"),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
