import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Sambalpur 2026",
  description: "Digital marketing for Sambalpur Sambalpuri saree exporters, Hirakud tourism, coal-belt B2B suppliers, and handloom brands. SEO and Google Ads for 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sambalpur-2026",
  },
  openGraph: {
    title: "Digital Marketing Sambalpur 2026",
    description: "Digital marketing for Sambalpur Sambalpuri saree exporters, Hirakud tourism, coal-belt B2B suppliers, and handloom brands. SEO and Google Ads for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sambalpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184452/pexels-photo-3184452.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Sambalpur Sambalpuri ikat saree Hirakud Dam coal belt Vedanta Odisha",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Sambalpur 2026",
    description: "Digital marketing for Sambalpur Sambalpuri saree exporters, Hirakud tourism, coal-belt B2B suppliers, and handloom brands. SEO and Google Ads for 2026.",
    images: ["https://images.pexels.com/photos/3184452/pexels-photo-3184452.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function SambalpurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-sambalpur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
