import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Bhubaneswar 2026",
  description: "Digital marketing for Bhubaneswar IT Park firms, KIIT and IIT student brands, Smart City businesses, and heritage tourism. SEO and Google Ads for 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhubaneswar-2026",
  },
  openGraph: {
    title: "Digital Marketing Bhubaneswar 2026",
    description: "Digital marketing for Bhubaneswar IT Park firms, KIIT and IIT student brands, Smart City businesses, and heritage tourism. SEO and Google Ads for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhubaneswar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/19843349/pexels-photo-19843349.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "The historic Lingaraj Temple complex in Bhubaneswar, Odisha",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Bhubaneswar 2026",
    description: "Digital marketing for Bhubaneswar IT Park firms, KIIT and IIT student brands, Smart City businesses, and heritage tourism. SEO and Google Ads for 2026.",
    images: ["https://images.pexels.com/photos/19843349/pexels-photo-19843349.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BhubaneswarPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-bhubaneswar-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
