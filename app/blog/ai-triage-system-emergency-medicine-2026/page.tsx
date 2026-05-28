import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Triage System Emergency Medicine",
  description: "AI triage systems decide treatment priority in busy ERs. Discover how algorithms are transforming emergency medicine and reducing preventable deaths in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-triage-system-emergency-medicine-2026" },
  openGraph: {
    title: "AI Triage System: Who Gets Treated First Is an Algorithm's Decision",
    description: "AI triage systems decide treatment priority in busy ERs. Discover how algorithms are transforming emergency medicine and reducing preventable deaths in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-triage-system-emergency-medicine-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI triage system in emergency department" }],
  },
  twitter: { card: "summary_large_image", title: "AI Triage System: Who Gets Treated First Is an Algorithm's Decision", description: "AI triage systems decide treatment priority in busy ERs. Discover how algorithms are transforming emergency medicine.", images: ["https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-triage-system-emergency-medicine-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
