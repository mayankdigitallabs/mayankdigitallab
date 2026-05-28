import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Smart Home Brain Automation Guide",
  description: "AI smart home systems control lighting, AC, security, and appliances from one algorithm that learns your habits. Best smart home AI for India apartments in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-smart-home-brain-automation-2026" },
  openGraph: {
    title: "AI Smart Home: One Algorithm Controls Everything",
    description: "AI smart home systems control lighting, AC, security, and appliances from one algorithm that learns your habits. Best smart home AI for India apartments in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-smart-home-brain-automation-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI smart home automation India apartment" }],
  },
  twitter: { card: "summary_large_image", title: "AI Smart Home: One Algorithm Controls Everything", description: "AI smart home systems control lighting, AC, security, and appliances from one algorithm that learns your habits. Best smart home AI for India apartments in 2026.", images: ["https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-smart-home-brain-automation-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
