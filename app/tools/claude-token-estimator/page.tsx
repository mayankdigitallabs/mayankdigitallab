import type { Metadata } from "next";
import { ClaudeTokenEstimator } from "./ClaudeTokenEstimator";

export const metadata: Metadata = {
  title: "Claude Token Estimator: Free Tool",
  description:
    "Paste any text to estimate token count and API cost for Claude Haiku, Sonnet and Opus models instantly. A free Claude token calculator by Mayank Digital Labs.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/tools/claude-token-estimator",
  },
  openGraph: {
    title: "Claude Token Estimator - Free Tool",
    description:
      "Estimate tokens and API cost for Claude Haiku, Sonnet, and Opus instantly.",
    url: "https://www.mayankdigitallabs.in/tools/claude-token-estimator",
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Token Estimator - Free Tool",
    description:
      "Estimate tokens and API cost for Claude Haiku, Sonnet, and Opus instantly.",
  },
};

export default function Page() {
  return <ClaudeTokenEstimator />;
}
