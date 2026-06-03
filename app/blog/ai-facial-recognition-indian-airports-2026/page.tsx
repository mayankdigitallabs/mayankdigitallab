import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Facial Recognition Indian Airports",
  description: "AI facial recognition at Indian airports lets passengers board with just their face - no boarding pass needed. How DigiYatra works at Delhi, Mumbai, Bengaluru airports.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-facial-recognition-indian-airports-2026" },
  openGraph: {
    title: "DigiYatra: Your Face Is Your Boarding Pass in India",
    description: "AI facial recognition at Indian airports lets passengers board with just their face - no boarding pass needed. How DigiYatra works at Delhi, Mumbai, Bengaluru airports.",
    url: "https://www.mayankdigitallabs.in/blog/ai-facial-recognition-indian-airports-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1753389/pexels-photo-1753389.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI facial recognition DigiYatra Indian airports" }],
  },
  twitter: { card: "summary_large_image", title: "DigiYatra: Your Face Is Your Boarding Pass in India", description: "AI facial recognition at Indian airports lets passengers board with just their face - no boarding pass needed. How DigiYatra works at Delhi, Mumbai, Bengaluru airports.", images: ["https://images.pexels.com/photos/1753389/pexels-photo-1753389.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-facial-recognition-indian-airports-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
