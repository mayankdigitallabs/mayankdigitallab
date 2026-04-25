import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Claude Token Estimator — Free Tool 2026",
  description:
    "Free Claude token estimator. Paste any text and instantly see token count and cost for Haiku, Sonnet, and Opus. No signup needed.",
  alternates: {
    canonical: "https://mayankdigitallabs.in/tools/claude-token-estimator",
  },
  openGraph: {
    title: "Claude Token Estimator — Free Tool 2026",
    description:
      "Paste any text and instantly see token count and cost for Claude Haiku, Sonnet, and Opus. Free tool by Mayank Digital Lab.",
    url: "https://mayankdigitallabs.in/tools/claude-token-estimator",
    siteName: "Mayank Digital Lab",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Claude token estimator — estimate tokens and cost for Claude AI models",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Token Estimator — Free Tool 2026",
    description:
      "Paste any text and instantly see token count and cost for Claude Haiku, Sonnet, and Opus.",
    images: [
      "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ClaudeTokenEstimatorPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "tools", "claude-token-estimator.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
