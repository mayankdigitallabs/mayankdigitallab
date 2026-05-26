import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Music Ghostwriters 2026",
  description: "Artists and labels secretly use AI to write songs, beats, and lyrics in 2026. Learn about Spotify AI tracks, copyright battles, and how AI is reshaping the music industry.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-music-ghostwriters-2026" },
  openGraph: {
    title: "AI Music Ghostwriters: How Artists Use AI to Make Songs in 2026",
    description: "Artists and labels secretly use AI to write songs, beats, and lyrics in 2026. Learn about Spotify AI tracks, copyright battles, and how AI is reshaping the music industry.",
    url: "https://www.mayankdigitallabs.in/blog/ai-music-ghostwriters-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI music ghostwriters 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Music Ghostwriters: How AI Is Changing the Music Industry in 2026",
    description: "Artists and labels secretly use AI to write songs, beats, and lyrics in 2026. Learn about Spotify AI tracks, copyright battles, and how AI is reshaping the music industry.",
    images: ["https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-music-ghostwriters-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
