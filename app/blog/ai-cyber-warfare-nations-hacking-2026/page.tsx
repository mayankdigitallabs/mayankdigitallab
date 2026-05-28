import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Cyber Warfare Nations Hacking",
  description: "AI cyber warfare uses autonomous AI agents for state-sponsored hacking. Explore how nations deploy AI to attack each other and defend critical infrastructure.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-cyber-warfare-nations-hacking-2026" },
  openGraph: {
    title: "AI Cyber Warfare: Nations Hacking Each Other with AI Agents",
    description: "AI cyber warfare uses autonomous AI agents for state-sponsored hacking. Explore how nations deploy AI to attack each other and defend critical infrastructure.",
    url: "https://www.mayankdigitallabs.in/blog/ai-cyber-warfare-nations-hacking-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/270700/pexels-photo-270700.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI cyber warfare - state sponsored hacking" }],
  },
  twitter: { card: "summary_large_image", title: "AI Cyber Warfare: Nations Hacking Each Other with AI Agents", description: "AI cyber warfare lets nations hack each other with autonomous AI agents. Explore how state-sponsored AI hacking works.", images: ["https://images.pexels.com/photos/270700/pexels-photo-270700.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-cyber-warfare-nations-hacking-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
