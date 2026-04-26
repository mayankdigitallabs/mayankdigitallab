import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Services in Lohardaga — Mayank Digital Labs",
  description:
    "Digital marketing agency serving Lohardaga businesses. SEO, Google Ads, website design & WhatsApp automation. Grow your Lohardaga business online. Free consultation!",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/lohardaga",
  },
  openGraph: {
    title: "Digital Marketing Services in Lohardaga — Mayank Digital Labs",
    description:
      "Digital marketing agency serving Lohardaga businesses. SEO, Google Ads, website design & WhatsApp automation. Free consultation!",
    url: "https://www.mayankdigitallabs.in/lohardaga",
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital marketing services in Lohardaga Jharkhand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Services in Lohardaga — Mayank Digital Labs",
    description:
      "SEO, website & WhatsApp automation for Lohardaga businesses. Free consultation!",
    images: [
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function LohardagaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "lohardaga.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
