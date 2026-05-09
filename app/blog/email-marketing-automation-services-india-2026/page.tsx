import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Email Marketing Automation Services in India: Complete Guide 2026",
  description: "Email marketing automation services in India for 2026: lifecycle flows, tools, pricing, and best practices to improve lead nurturing and sales.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/email-marketing-automation-services-india-2026" },
  openGraph: {
    title: "Email Marketing Automation Services in India: Complete Guide 2026",
    description: "Email marketing automation services in India for 2026: lifecycle flows, tools, pricing, and best practices to improve lead nurturing and sales.",
    url: "https://www.mayankdigitallabs.in/blog/email-marketing-automation-services-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Email Marketing Automation Services in India: Complete Guide 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Email Marketing Automation Services in India: Complete Guide 2026",
    description: "Email marketing automation services in India for 2026: lifecycle flows, tools, pricing, and best practices to improve lead nurturing and sales.",
    images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "email-marketing-automation-services-india-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
