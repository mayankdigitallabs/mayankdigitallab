import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Adaptive Learning India Guide 2026",
  description: "AI adaptive learning gives every student a personalized curriculum based on their pace and weak areas. How BYJU's, Khan Academy, and Indian EdTech use AI tutoring.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-adaptive-learning-personalized-curriculum-2026" },
  openGraph: {
    title: "AI Adaptive Learning: Every Student's Personal Tutor",
    description: "AI adaptive learning gives every student a personalized curriculum based on their pace and weak areas. How BYJU's, Khan Academy, and Indian EdTech use AI tutoring.",
    url: "https://www.mayankdigitallabs.in/blog/ai-adaptive-learning-personalized-curriculum-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI adaptive learning personalized curriculum India" }],
  },
  twitter: { card: "summary_large_image", title: "AI Adaptive Learning: Every Student's Personal Tutor", description: "AI adaptive learning gives every student a personalized curriculum based on their pace and weak areas. How BYJU's, Khan Academy, and Indian EdTech use AI tutoring.", images: ["https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-adaptive-learning-personalized-curriculum-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
