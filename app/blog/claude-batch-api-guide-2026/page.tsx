import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Claude Batch API Guide 2026: Cut Costs by 50%",
  description:
    "Claude Batch API 2026 — process thousands of prompts at 50% lower cost, async results, Python + TypeScript examples, and when to use it vs standard API.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/claude-batch-api-guide-2026",
  },
  openGraph: {
    title: "Claude Batch API Guide 2026: Cut Costs by 50%",
    description:
      "Claude Batch API 2026 — process thousands of prompts at 50% lower cost, async results, Python + TypeScript examples, and when to use it vs standard API.",
    url: "https://www.mayankdigitallabs.in/blog/claude-batch-api-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "claude batch api — server racks processing thousands of AI requests asynchronously",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Batch API Guide 2026: Cut Costs by 50%",
    description:
      "Process thousands of prompts at 50% lower cost using Claude Batch API. Async results, real examples, when to use it.",
    images: [
      "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ClaudeBatchApiGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-batch-api-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
