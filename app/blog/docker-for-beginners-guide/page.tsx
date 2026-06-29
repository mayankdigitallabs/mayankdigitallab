import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Docker for Beginners Complete Guide",
  description:
    "Docker for beginners in 2026: install, images, containers, volumes, networks, Dockerfile, Compose. A step-by-step guide with real examples to start shipping.",
  keywords: [
    "docker for beginners",
    "docker tutorial 2026",
    "dockerfile guide",
    "docker compose tutorial",
    "learn docker",
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/docker-for-beginners-guide",
  },
  openGraph: {
    title: "Docker for Beginners: Complete Step-by-Step Guide",
    description:
      "Docker for beginners in 2026: install, images, containers, volumes, networks, Dockerfile, Compose. A step-by-step guide with real examples to start shipping.",
    url: "https://www.mayankdigitallabs.in/blog/docker-for-beginners-guide",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/8555366/pexels-photo-8555366.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Stacked shipping containers illustrating Docker container concept" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Docker for Beginners Complete Guide 2026",
    description: "Docker for beginners in 2026: install, images, containers, volumes, networks, Dockerfile, Compose. A step-by-step guide with real examples to start shipping.",
    images: ["https://images.pexels.com/photos/8555366/pexels-photo-8555366.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "docker-for-beginners-guide.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
