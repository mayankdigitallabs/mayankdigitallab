import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Grading System: Teachers Guide 2026",
  description: "AI grading systems check handwritten answer sheets in seconds and give detailed feedback faster than any teacher. How Indian schools and coaching use AI.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-grading-system-teachers-2026" },
  openGraph: {
    title: "AI Grading Systems: Replacing Manual Answer Checking",
    description: "AI grading systems check handwritten answer sheets in seconds and give detailed feedback faster than any teacher. How Indian schools and coaching use AI.",
    url: "https://www.mayankdigitallabs.in/blog/ai-grading-system-teachers-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI grading system for teachers India CBSE" }],
  },
  twitter: { card: "summary_large_image", title: "AI Grading Systems: Replacing Manual Answer Checking", description: "20 million board exam students. Millions of answer sheets. How AI grading is solving India's biggest education bottleneck.", images: ["https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-grading-system-teachers-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
