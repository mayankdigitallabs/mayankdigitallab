import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Zoho Automation for Your Business: Step-by-Step 2026",
  description: "Connect Zoho automation to your business in 2026. Step-by-step guide to automate emails, invoices, leads & more. Save 15+ hours/week starting today.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/zoho-automation-business-guide-2026",
  },
  openGraph: {
    title: "How to Use Zoho Automation for Your Business: Step-by-Step Guide 2026",
    description: "Step-by-step guide to Zoho automation for business in 2026. Save 15+ hours/week.",
    url: "https://www.mayankdigitallabs.in/blog/zoho-automation-business-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Zoho automation for business step by step guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zoho Automation for Your Business: Step-by-Step 2026",
    description: "Step-by-step guide to Zoho automation for business in 2026. Save 15+ hours/week.",
    images: ["https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function ZohoAutomationBusinessGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "zoho-automation-business-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
