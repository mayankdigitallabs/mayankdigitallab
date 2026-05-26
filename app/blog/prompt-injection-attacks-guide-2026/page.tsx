import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Prompt Injection Attacks Guide 2026",
  description: "Hackers hide malicious instructions in documents and websites — AI reads them and executes the attack. Prompt injection is the new cyber threat most businesses have never heard of.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/prompt-injection-attacks-guide-2026" },
  openGraph: {
    title: "Prompt Injection: New AI Cyber Threat in 2026",
    description: "Hackers hide malicious instructions in documents and websites — AI reads them and executes the attack. Prompt injection is the new cyber threat most businesses have never heard of.",
    url: "https://www.mayankdigitallabs.in/blog/prompt-injection-attacks-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/5935760/pexels-photo-5935760.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "prompt injection attacks 2026 — hacker manipulating AI systems through hidden instructions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prompt Injection: New AI Cyber Threat in 2026",
    description: "Hackers hide malicious instructions in documents and websites — AI reads them and executes the attack. Prompt injection is the new cyber threat most businesses have never heard of.",
    images: ["https://images.pexels.com/photos/5935760/pexels-photo-5935760.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "prompt-injection-attacks-guide-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
