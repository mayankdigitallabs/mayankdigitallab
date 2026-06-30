import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Start Freelancing in 2026",
  description:
    "How to start freelancing in 2026: pick a service, set rates in INR, find first clients on LinkedIn, Upwork, Contra. A practical beginner's guide for India.",
  keywords: [
    "how to start freelancing 2026",
    "freelancing for beginners india",
    "freelance services india",
    "freelancing platforms india",
    "first freelance client",
  ],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/how-to-start-freelancing-2026-beginner-guide" },
  openGraph: {
    title: "How to Start Freelancing in 2026: Beginner's Guide",
    description: "How to start freelancing in 2026: pick a service, set rates in INR, find first clients on LinkedIn, Upwork, Contra. A practical beginner's guide for India.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-start-freelancing-2026-beginner-guide",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/9052803/pexels-photo-9052803.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Person on laptop starting freelancing in India 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Start Freelancing in 2026 Beginner Guide",
    description: "How to start freelancing in 2026: pick a service, set rates in INR, find first clients on LinkedIn, Upwork, Contra. A practical beginner's guide for India.",
    images: ["https://images.pexels.com/photos/9052803/pexels-photo-9052803.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "how-to-start-freelancing-2026-beginner-guide.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
