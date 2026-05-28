import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Legal Aid India: Free Advice Guide",
  description: "AI legal aid chatbots give free legal advice in Hindi and regional languages to millions who cannot afford a lawyer. How AI is democratising justice in India.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-legal-aid-poor-india-2026" },
  openGraph: {
    title: "AI Legal Aid: Free Legal Advice for Every Indian",
    description: "AI legal aid chatbots give free legal advice in Hindi and regional languages to millions who cannot afford a lawyer. How AI is democratising justice in India.",
    url: "https://www.mayankdigitallabs.in/blog/ai-legal-aid-poor-india-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/5673521/pexels-photo-5673521.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI legal aid free advice India justice" }],
  },
  twitter: { card: "summary_large_image", title: "AI Legal Aid: Free Legal Advice for Every Indian", description: "AI legal aid chatbots give free legal advice in Hindi and regional languages to millions who cannot afford a lawyer. How AI is democratising justice in India.", images: ["https://images.pexels.com/photos/5673521/pexels-photo-5673521.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-legal-aid-poor-india-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
