import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Phishing Detection Email Security",
  description: "AI phishing detection stops fake emails before they reach your inbox. How Indian businesses and banks use AI to block phishing attacks in real time in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-phishing-detection-email-security-2026" },
  openGraph: {
    title: "AI Phishing Detection: Email That Fights Back",
    description: "AI phishing detection stops fake emails before they reach your inbox. How Indian businesses and banks use AI to block phishing attacks in real time in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-phishing-detection-email-security-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/5474298/pexels-photo-5474298.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI phishing detection email security system" }],
  },
  twitter: { card: "summary_large_image", title: "AI Phishing Detection: Email That Fights Back", description: "AI phishing detection stops fake emails before they reach your inbox. How Indian businesses and banks use AI to block phishing attacks in real time in 2026.", images: ["https://images.pexels.com/photos/5474298/pexels-photo-5474298.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-phishing-detection-email-security-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
