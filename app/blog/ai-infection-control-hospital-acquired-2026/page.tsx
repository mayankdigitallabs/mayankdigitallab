import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Infection Control Hospital Guide",
  description: "AI predicts hospital-acquired infections before they spread, cutting HAI rates by up to 40%. Learn how infection control algorithms protect patients in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-infection-control-hospital-acquired-2026" },
  openGraph: {
    title: "AI Infection Control: Predicting Hospital-Acquired Infections",
    description: "AI predicts hospital-acquired infections before they spread, cutting HAI rates by up to 40%. Learn how infection control algorithms protect patients in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-infection-control-hospital-acquired-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3993212/pexels-photo-3993212.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI infection control in hospital" }],
  },
  twitter: { card: "summary_large_image", title: "AI Infection Control: Predicting Hospital-Acquired Infections", description: "AI predicts hospital-acquired infections before they spread. Learn how infection control algorithms cut HAI rates by up to 40%.", images: ["https://images.pexels.com/photos/3993212/pexels-photo-3993212.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-infection-control-hospital-acquired-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
