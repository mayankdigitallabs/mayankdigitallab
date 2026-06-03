import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Dubbing Hollywood Actors 2026",
  description: "How AI dubbing works in Hollywood - studios clone actor voices for 40 languages, SAG-AFTRA consent rules, Netflix use cases, and what it means for actors.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-dubbing-hollywood-voice-2026",
  },
  openGraph: {
    title: "AI Dubbing Hollywood & Bollywood Actors 2026",
    description: "How AI dubbing works in Hollywood - studios clone actor voices for 40 languages, SAG-AFTRA consent rules, Netflix use cases, and what it means for actors.",
    url: "https://www.mayankdigitallabs.in/blog/ai-dubbing-hollywood-voice-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI dubbing technology in Hollywood studio 2026",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Dubbing Hollywood & Bollywood Actors 2026",
    description: "How AI dubbing works in Hollywood - studios clone actor voices for 40 languages, SAG-AFTRA consent rules, Netflix use cases, and what it means for actors.",
    images: ["https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogAiDubbingPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-dubbing-hollywood-voice-2026.html"), "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
