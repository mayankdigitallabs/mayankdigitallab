import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Sports Coaching India: IPL Guide",
  description: "AI sports coaching analyses every movement of Indian athletes to improve performance. How IPL, Virat Kohli's team, and Olympic coaches use AI analytics in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-sports-coaching-india-athletes-2026" },
  openGraph: {
    title: "AI Sports Coaching: Algorithms Analysing Every Move",
    description: "AI sports coaching analyses every movement of Indian athletes to improve performance. How IPL, Virat Kohli's team, and Olympic coaches use AI analytics in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-sports-coaching-india-athletes-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/36741131/pexels-photo-36741131.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI sports coaching analytics Indian athletes" }],
  },
  twitter: { card: "summary_large_image", title: "AI Sports Coaching: Algorithms Analysing Every Move", description: "AI sports coaching analyses every movement of Indian athletes to improve performance. How IPL, Virat Kohli's team, and Olympic coaches use AI analytics in 2026.", images: ["https://images.pexels.com/photos/36741131/pexels-photo-36741131.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-sports-coaching-india-athletes-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
