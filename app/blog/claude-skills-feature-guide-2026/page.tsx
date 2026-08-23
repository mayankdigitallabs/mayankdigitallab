import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Claude Skills Feature Guide 2026",
  description:
    "Claude Skills feature 2026 - what they are, how to build and use them, real examples, and how Skills compare to Projects and Agents. Beginner-friendly guide.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/claude-skills-feature-guide-2026",
  },
  openGraph: {
    title: "Claude Skills Feature 2026: Build & Use Guide",
    description:
      "Claude Skills feature 2026 - what they are, how to build and use them, real examples, and how Skills compare to Projects and Agents. Beginner-friendly guide.",
    url: "https://www.mayankdigitallabs.in/blog/claude-skills-feature-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8438923/pexels-photo-8438923.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "claude skills feature - laptop screen showing Claude AI with custom skill instructions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Skills Feature 2026: Build & Use Guide",
    description:
      "Claude Skills feature 2026 - what they are, how to build and use them, real examples, and how Skills compare to Projects and Agents. Beginner-friendly guide.",
    images: [
      "https://images.pexels.com/photos/8438923/pexels-photo-8438923.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ClaudeSkillsFeaturePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-skills-feature-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
