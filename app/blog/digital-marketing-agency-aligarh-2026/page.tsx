import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Aligarh 2026",
  description: "Digital marketing agency in Aligarh for lock manufacturing, hardware exports, and AMU ecosystem. SEO and Google Ads to grow your Aligarh business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-aligarh-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Aligarh 2026 - Lock Capital",
    description: "Digital marketing agency in Aligarh for lock manufacturing, hardware exports, and AMU ecosystem. SEO and Google Ads to grow your Aligarh business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-aligarh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/39624/padlock-lock-chain-key-39624.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Brass padlock and chain, representing Aligarh's lock manufacturing industry",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Aligarh 2026 - Lock Capital",
    description: "Digital marketing agency in Aligarh for lock manufacturing, hardware exports, and AMU ecosystem. SEO and Google Ads to grow your Aligarh business in 2026.",
    images: ["https://images.pexels.com/photos/39624/padlock-lock-chain-key-39624.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function AligarhPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-aligarh-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
