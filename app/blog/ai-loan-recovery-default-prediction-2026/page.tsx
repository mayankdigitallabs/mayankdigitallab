import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Loan Recovery Default Prediction",
  description: "AI loan recovery prediction identifies borrowers likely to default before they miss payments. How Indian banks and NBFCs use AI to cut NPA rates and recover loans.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-loan-recovery-default-prediction-2026" },
  openGraph: {
    title: "AI Loan Recovery: Predict Default Before It Happens",
    description: "AI loan recovery prediction identifies borrowers likely to default before they miss payments. How Indian banks and NBFCs use AI to cut NPA rates and recover loans.",
    url: "https://www.mayankdigitallabs.in/blog/ai-loan-recovery-default-prediction-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3943732/pexels-photo-3943732.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI loan recovery default prediction India banking" }],
  },
  twitter: { card: "summary_large_image", title: "AI Loan Recovery: Predict Default Before It Happens", description: "AI loan recovery prediction identifies borrowers likely to default before they miss payments. How Indian banks and NBFCs use AI to cut NPA rates and recover loans.", images: ["https://images.pexels.com/photos/3943732/pexels-photo-3943732.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-loan-recovery-default-prediction-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
