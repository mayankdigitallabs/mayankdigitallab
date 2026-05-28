import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Autonomous Drones Weapons Guide",
  description: "AI autonomous drones select targets without human input. Explore how lethal autonomous weapons work, who is building them, and the global ethics debate in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-autonomous-drones-weapons-guide-2026" },
  openGraph: {
    title: "AI Autonomous Drones: Weapons That Choose Their Own Targets",
    description: "AI autonomous drones select targets without human input. Explore how lethal autonomous weapons work, who is building them, and the global ethics debate in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-autonomous-drones-weapons-guide-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4709285/pexels-photo-4709285.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI autonomous drone - lethal autonomous weapons system" }],
  },
  twitter: { card: "summary_large_image", title: "AI Autonomous Drones: Weapons That Choose Their Own Targets", description: "AI autonomous drones select targets without human input. Explore how lethal autonomous weapons work and the global ethics debate.", images: ["https://images.pexels.com/photos/4709285/pexels-photo-4709285.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-autonomous-drones-weapons-guide-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
