import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Shadow AI at Work 2026",
  description: "Shadow AI is when employees secretly use ChatGPT at work without IT knowing. Learn the data risks, compliance issues, and how companies can build a safe AI policy.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/shadow-ai-employees-chatgpt-work-2026" },
  openGraph: {
    title: "Shadow AI at Work: Employees Using ChatGPT Without Approval",
    description: "Shadow AI is when employees secretly use ChatGPT at work without IT knowing. Learn the data risks, compliance issues, and how companies can build a safe AI policy.",
    url: "https://www.mayankdigitallabs.in/blog/shadow-ai-employees-chatgpt-work-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Shadow AI at work" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shadow AI at Work: Employees Using ChatGPT Without IT Approval in 2026",
    description: "Shadow AI is when employees secretly use ChatGPT at work without IT knowing. Learn the data risks, compliance issues, and how companies can build a safe AI policy.",
    images: ["https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "shadow-ai-employees-chatgpt-work-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
