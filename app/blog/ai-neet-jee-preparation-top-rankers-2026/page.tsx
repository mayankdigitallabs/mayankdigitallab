import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI for NEET JEE Preparation India",
  description: "Top NEET and JEE rankers use AI differently from average students. How AI tools help Indian students crack competitive exams with personalized preparation in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-neet-jee-preparation-top-rankers-2026" },
  openGraph: {
    title: "AI in NEET and JEE: How Top Rankers Use It",
    description: "Top NEET and JEE rankers use AI differently from average students. How AI tools help Indian students crack competitive exams with personalized preparation in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-neet-jee-preparation-top-rankers-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/267669/pexels-photo-267669.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI NEET JEE preparation top rankers India" }],
  },
  twitter: { card: "summary_large_image", title: "AI in NEET and JEE: How Top Rankers Use It", description: "Top NEET and JEE rankers use AI differently from average students. How AI tools help Indian students crack competitive exams with personalized preparation in 2026.", images: ["https://images.pexels.com/photos/267669/pexels-photo-267669.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-neet-jee-preparation-top-rankers-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
