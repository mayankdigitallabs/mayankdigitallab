import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Ludhiana 2026",
  description: "Digital marketing agency in Ludhiana for knitwear exports, Hero Cycles, and steel engineering. SEO and Google Ads to grow your Ludhiana business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ludhiana-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Ludhiana 2026 - Knitwear Hub",
    description: "Digital marketing agency in Ludhiana for knitwear exports, Hero Cycles, and steel engineering. SEO and Google Ads to grow your Ludhiana business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ludhiana-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184344/pexels-photo-3184344.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Ludhiana knitwear and bicycle manufacturing hub",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Ludhiana 2026 - Knitwear Hub",
    description: "Digital marketing agency in Ludhiana for knitwear exports, Hero Cycles, and steel engineering. SEO and Google Ads to grow your Ludhiana business in 2026.",
    images: ["https://images.pexels.com/photos/3184344/pexels-photo-3184344.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function LudhianaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-ludhiana-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
