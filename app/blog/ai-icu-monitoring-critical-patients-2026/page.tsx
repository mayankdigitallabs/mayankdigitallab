import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI in ICU: Critical Patient Monitoring",
  description: "AI systems in the ICU monitor critical patients 24/7, predicting deterioration before it happens. See how algorithms are reducing ICU deaths and nurse workload in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-icu-monitoring-critical-patients-2026",
  },
  openGraph: {
    title: "AI in the ICU: Algorithms Monitoring Critical Patients 24/7",
    description: "AI systems in the ICU monitor critical patients 24/7, predicting deterioration before it happens. See how algorithms are reducing ICU deaths and nurse workload in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-icu-monitoring-critical-patients-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/2324837/pexels-photo-2324837.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI in ICU - critical patient monitoring with algorithms",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI in the ICU: Algorithms Monitoring Critical Patients 24/7",
    description: "AI systems in the ICU monitor critical patients 24/7, predicting deterioration before it happens. See how algorithms reduce ICU deaths.",
    images: ["https://images.pexels.com/photos/2324837/pexels-photo-2324837.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-icu-monitoring-critical-patients-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
