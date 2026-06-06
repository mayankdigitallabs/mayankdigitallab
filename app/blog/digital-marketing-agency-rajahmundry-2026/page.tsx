import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Rajahmundry 2026",
  description: "Digital marketing for Rajahmundry paper mills, oil refinery firms, and Godavari tourism. SEO and Google Ads to grow your Rajahmundry business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rajahmundry-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Rajahmundry 2026",
    description: "Digital marketing for Rajahmundry paper mills, oil refinery firms, and Godavari tourism. SEO and Google Ads to grow your Rajahmundry business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rajahmundry-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Rajahmundry paper mills oil refinery Godavari tourism Andhra Pradesh",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Rajahmundry 2026",
    description: "Digital marketing for Rajahmundry paper mills, oil refinery firms, and Godavari tourism. SEO and Google Ads to grow your Rajahmundry business in 2026.",
    images: ["https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function RajahmundryPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-rajahmundry-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
