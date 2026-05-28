import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Return Fraud Detection Guide",
  description: "AI return fraud detection catches fake return claims before they cost retailers money. See how machine learning identifies fraudulent patterns in real time.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-return-fraud-detection-ecommerce-2026" },
  openGraph: {
    title: "AI Return Fraud Detection: Catching Fake Return Claims Automatically",
    description: "AI return fraud detection catches fake return claims before they cost retailers money. See how machine learning identifies fraudulent patterns in real time.",
    url: "https://www.mayankdigitallabs.in/blog/ai-return-fraud-detection-ecommerce-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI return fraud detection ecommerce packages" }],
  },
  twitter: { card: "summary_large_image", title: "AI Return Fraud Detection: Catching Fake Return Claims Automatically", description: "AI catches wardrobing, empty box fraud, and organized fraud rings before refunds are issued, saving Rs. 8,000-15,000 crore annually.", images: ["https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-return-fraud-detection-ecommerce-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
