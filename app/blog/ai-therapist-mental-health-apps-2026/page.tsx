import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Therapist Mental Health 2026",
  description: "Woebot, Wysa, and Replika are AI therapy apps used by millions. This guide compares them to human therapy, explains their limits, and who should use them.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-therapist-mental-health-apps-2026",
  },
  openGraph: {
    title: "AI Therapist Apps 2026: Woebot, Wysa & Replika",
    description: "Woebot, Wysa, and Replika are AI therapy apps used by millions. This guide compares them to human therapy, explains their limits, and who should use them.",
    url: "https://www.mayankdigitallabs.in/blog/ai-therapist-mental-health-apps-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI therapist mental health apps 2026 — person using mental health app on smartphone",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Therapist Apps 2026: Woebot, Wysa & Replika",
    description: "Woebot, Wysa, and Replika are AI therapy apps used by millions. This guide compares them to human therapy, explains their limits, and who should use them.",
    images: ["https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogAiTherapistPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-therapist-mental-health-apps-2026.html"), "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
