import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Home Loan Approval in 10 Minutes",
  description: "AI mortgage underwriting approves home loans in 10 minutes by analyzing income, credit history, and property value automatically. How Indian banks use AI for loans.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-mortgage-underwriting-home-loan-2026" },
  openGraph: {
    title: "AI Mortgage: Home Loans Approved in 10 Minutes",
    description: "AI mortgage underwriting approves home loans in 10 minutes by analyzing income, credit history, and property value automatically. How Indian banks use AI for loans.",
    url: "https://www.mayankdigitallabs.in/blog/ai-mortgage-underwriting-home-loan-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI mortgage underwriting home loan approval India" }],
  },
  twitter: { card: "summary_large_image", title: "AI Mortgage: Home Loans Approved in 10 Minutes", description: "AI mortgage underwriting approves home loans in 10 minutes by analyzing income, credit history, and property value automatically. How Indian banks use AI for loans.", images: ["https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-mortgage-underwriting-home-loan-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
