import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Salem 2026",
  description: "Digital marketing agency in Salem for steel plants, textile mills, and turmeric traders. SEO and Google Ads to grow your Salem business in Tamil Nadu 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-salem-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Salem 2026",
    description: "Digital marketing agency in Salem for steel plants, textile mills, and turmeric traders. SEO and Google Ads to grow your Salem business in Tamil Nadu 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-salem-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184416/pexels-photo-3184416.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Salem digital marketing agency Tamil Nadu",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Salem 2026",
    description: "Digital marketing agency in Salem for steel plants, textile mills, and turmeric traders. SEO and Google Ads to grow your Salem business in Tamil Nadu 2026.",
    images: ["https://images.pexels.com/photos/3184416/pexels-photo-3184416.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function SalemPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-salem-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
