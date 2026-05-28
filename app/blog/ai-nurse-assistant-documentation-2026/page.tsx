import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Nurse Assistant Documentation",
  description: "AI nurse assistants cut documentation time by up to 70%, giving frontline staff more time for patient care. See which tools hospitals are deploying in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-nurse-assistant-documentation-2026" },
  openGraph: {
    title: "AI Nurse Assistant: Reducing Documentation Burden on Frontline Staff",
    description: "AI nurse assistants cut documentation time by up to 70%, giving frontline staff more time for patient care. See which tools hospitals are deploying in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-nurse-assistant-documentation-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/6129049/pexels-photo-6129049.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI nurse assistant using documentation tool" }],
  },
  twitter: { card: "summary_large_image", title: "AI Nurse Assistant: Reducing Documentation Burden on Frontline Staff", description: "AI nurse assistants cut documentation time by 70%, returning hours of every shift to patient care. See which tools hospitals deploy.", images: ["https://images.pexels.com/photos/6129049/pexels-photo-6129049.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-nurse-assistant-documentation-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
