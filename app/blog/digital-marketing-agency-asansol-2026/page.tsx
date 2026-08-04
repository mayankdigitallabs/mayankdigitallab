import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Asansol 2026",
  description: "Digital marketing for Asansol steel plants, coal mining firms, and tier-2 healthcare brands. SEO and Google Ads to grow your Asansol business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-asansol-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Asansol 2026",
    description: "Digital marketing for Asansol steel plants, coal mining firms, and tier-2 healthcare brands. SEO and Google Ads to grow your Asansol business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-asansol-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/32325794/pexels-photo-32325794.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Aerial view of an open-pit coal mining operation, representing Asansol's Eastern Coalfields belt",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Asansol 2026",
    description: "Digital marketing for Asansol steel plants, coal mining firms, and tier-2 healthcare brands. SEO and Google Ads to grow your Asansol business in 2026.",
    images: ["https://images.pexels.com/photos/32325794/pexels-photo-32325794.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function AsansolPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-asansol-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
