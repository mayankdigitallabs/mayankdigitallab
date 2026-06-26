import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Thrissur 2026",
  description: "Digital marketing for Thrissur gold jewellery showrooms, KSFE chit funds, and Ayurveda centres. SEO and Google Ads to grow your Thrissur business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-thrissur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Thrissur 2026",
    description: "Digital marketing for Thrissur gold jewellery showrooms, KSFE chit funds, and Ayurveda centres. SEO and Google Ads to grow your Thrissur business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-thrissur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184437/pexels-photo-3184437.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Thrissur gold jewellery KSFE chit funds Ayurveda Kerala",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Thrissur 2026",
    description: "Digital marketing for Thrissur gold jewellery showrooms, KSFE chit funds, and Ayurveda centres. SEO and Google Ads to grow your Thrissur business in 2026.",
    images: ["https://images.pexels.com/photos/3184437/pexels-photo-3184437.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function ThrissurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-thrissur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
