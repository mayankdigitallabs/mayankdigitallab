import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Campus Security India Guide 2026",
  description: "AI campus security uses facial recognition and behaviour analysis to protect Indian schools and colleges. The benefits, the controversy, and the privacy debate.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-campus-security-facial-recognition-2026" },
  openGraph: {
    title: "AI Campus Security: Facial Recognition in Schools",
    description: "AI campus security uses facial recognition and behaviour analysis to protect Indian schools and colleges. The benefits, the controversy, and the privacy debate.",
    url: "https://www.mayankdigitallabs.in/blog/ai-campus-security-facial-recognition-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI campus security facial recognition Indian school" }],
  },
  twitter: { card: "summary_large_image", title: "AI Campus Security: Facial Recognition in Schools", description: "AI campus security uses facial recognition and behaviour analysis to protect Indian schools and colleges. The benefits, the controversy, and the privacy debate.", images: ["https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-campus-security-facial-recognition-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
