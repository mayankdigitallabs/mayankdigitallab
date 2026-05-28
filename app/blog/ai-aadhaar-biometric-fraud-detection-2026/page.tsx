import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI in Aadhaar: Biometric Fraud Guide",
  description: "AI in Aadhaar detects biometric spoofing, duplicate enrollments, and identity fraud across India's 140 crore citizens. How UIDAI uses AI to protect your identity.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-aadhaar-biometric-fraud-detection-2026" },
  openGraph: {
    title: "AI in Aadhaar: Protecting 140 Crore Identities",
    description: "AI in Aadhaar detects biometric spoofing, duplicate enrollments, and identity fraud across India's 140 crore citizens. How UIDAI uses AI to protect your identity.",
    url: "https://www.mayankdigitallabs.in/blog/ai-aadhaar-biometric-fraud-detection-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3943727/pexels-photo-3943727.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI Aadhaar biometric fraud detection India" }],
  },
  twitter: { card: "summary_large_image", title: "AI in Aadhaar: Protecting 140 Crore Identities", description: "AI in Aadhaar detects biometric spoofing, duplicate enrollments, and identity fraud across India's 140 crore citizens. How UIDAI uses AI to protect your identity.", images: ["https://images.pexels.com/photos/3943727/pexels-photo-3943727.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-aadhaar-biometric-fraud-detection-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
