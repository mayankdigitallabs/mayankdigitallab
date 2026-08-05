import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "What is CRM Automation 2026",
  description: "What is CRM automation? Learn how it works, what tasks it automates & which CRM tools save businesses 10+ hours/week in 2026. Beginner-friendly guide.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/what-is-crm-automation-guide-2026",
  },
  openGraph: {
    title: "What is CRM Automation? Time-Saving Guide 2026",
    description: "CRM automation explained - how it works, what tasks it automates & which tools save 10+ hours/week.",
    url: "https://www.mayankdigitallabs.in/blog/what-is-crm-automation-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "What is CRM automation - complete guide 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is CRM Automation? Complete Guide 2026",
    description: "CRM automation explained - what it does and how it saves 10+ hours/week for businesses.",
    images: ["https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WhatIsCrmAutomationPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "what-is-crm-automation-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
