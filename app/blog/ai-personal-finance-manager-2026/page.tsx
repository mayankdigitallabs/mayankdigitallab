import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Personal Finance Manager Guide",
  description: "AI personal finance manager apps track spending, predict expenses, and give personalized investment advice without a CA. Best India AI finance apps 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-personal-finance-manager-2026" },
  openGraph: {
    title: "AI Personal Finance Manager: No CA Needed",
    description: "AI personal finance manager apps track spending, predict expenses, and give personalized investment advice without a CA. Best India AI finance apps 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-personal-finance-manager-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/534229/pexels-photo-534229.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI personal finance manager India budgeting app" }],
  },
  twitter: { card: "summary_large_image", title: "AI Personal Finance Manager: No CA Needed", description: "INDmoney, Fi Money, CRED - how India's AI finance apps track every rupee and save you thousands in taxes automatically.", images: ["https://images.pexels.com/photos/534229/pexels-photo-534229.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-personal-finance-manager-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
