import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Voice Agents for Customer Support: Guide 2026",
  description:
    "AI voice agents for customer support 2026 — how they work, top 6 platforms with USD pricing, setup steps, and real cost savings vs human call centers.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-voice-agents-customer-support-2026",
  },
  openGraph: {
    title: "AI Voice Agents for Customer Support: Guide 2026",
    description:
      "AI voice agents for customer support 2026 — how they work, top 6 platforms with USD pricing, setup steps, and real cost savings vs human call centers.",
    url: "https://www.mayankdigitallabs.in/blog/ai-voice-agents-customer-support-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai voice agents customer support — headset with AI voice waveform on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Voice Agents for Customer Support: Guide 2026",
    description:
      "How AI voice agents handle customer calls 24/7, with top 6 platforms compared and USD pricing breakdown.",
    images: [
      "https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiVoiceAgentsCustomerSupportPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "ai-voice-agents-customer-support-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
