import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Drug Discovery Guide 2026",
  description: "AI is cutting drug discovery from 10 years to months. AlphaFold, Halicin, and INS018-055 show how AI finds new medicines faster and cheaper than ever.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-drug-discovery-medicine-2026",
  },
  openGraph: {
    title: "AI Drug Discovery 2026: New Medicines in Weeks",
    description: "AI is cutting drug discovery from 10 years to months. AlphaFold, Halicin, and INS018-055 show how AI finds new medicines faster and cheaper than ever.",
    url: "https://www.mayankdigitallabs.in/blog/ai-drug-discovery-medicine-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3735711/pexels-photo-3735711.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI drug discovery 2026 - AI model finding new medicine molecules",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Drug Discovery 2026: New Medicines in Weeks",
    description: "AI is cutting drug discovery from 10 years to months. AlphaFold, Halicin, and INS018-055 show how AI finds new medicines faster and cheaper than ever.",
    images: ["https://images.pexels.com/photos/3735711/pexels-photo-3735711.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogAiDrugDiscoveryPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-drug-discovery-medicine-2026.html"), "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
