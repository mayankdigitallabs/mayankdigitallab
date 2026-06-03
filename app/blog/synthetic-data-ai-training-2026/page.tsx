import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Synthetic Data AI Training 2026",
  description: "Real data ran out. Now OpenAI, Google, and Meta train AI on fake AI-generated data. Discover how synthetic data works, who makes it, and why it matters in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/synthetic-data-ai-training-2026" },
  openGraph: {
    title: "Synthetic Data: Secret Fuel Behind All AI 2026",
    description: "Real data ran out. Now OpenAI, Google, and Meta train AI on fake AI-generated data. Discover how synthetic data works, who makes it, and why it matters in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/synthetic-data-ai-training-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/8438956/pexels-photo-8438956.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "synthetic data AI training 2026 - AI generating fake data for model training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Synthetic Data: Secret Fuel Behind All AI 2026",
    description: "Real data ran out. Now OpenAI, Google, and Meta train AI on fake AI-generated data. Discover how synthetic data works, who makes it, and why it matters in 2026.",
    images: ["https://images.pexels.com/photos/8438956/pexels-photo-8438956.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "synthetic-data-ai-training-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
