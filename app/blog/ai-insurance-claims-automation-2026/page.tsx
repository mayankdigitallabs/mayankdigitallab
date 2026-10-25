import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Insurance Claims Automation Guide",
  description: "AI insurance claims processing reduces settlement from weeks to minutes. How Indian insurers use AI to verify, assess damage, detect fraud, and pay claims faster.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-insurance-claims-automation-2026" },
  openGraph: {
    title: "AI Insurance Claims: Weeks to Minutes in India",
    description: "AI insurance claims processing reduces settlement from weeks to minutes. How Indian insurers use AI to verify, assess damage, detect fraud, and pay claims faster.",
    url: "https://www.mayankdigitallabs.in/blog/ai-insurance-claims-automation-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/7688374/pexels-photo-7688374.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI insurance claims processing India settlement" }],
  },
  twitter: { card: "summary_large_image", title: "AI Insurance Claims: Weeks to Minutes in India", description: "Acko settles 80% of motor claims in under 1 hour with AI. How Indian insurers are using AI photo assessment, fraud detection, and automated approvals.", images: ["https://images.pexels.com/photos/7688374/pexels-photo-7688374.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-insurance-claims-automation-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
