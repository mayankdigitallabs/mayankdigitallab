import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Trivandrum 2026",
  description: "Digital marketing for Trivandrum Technopark IT firms, Ayurveda hospitals and Kovalam beach hotels. SEO and Google Ads to grow your business fast in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-thiruvananthapuram-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Thiruvananthapuram 2026",
    description: "Digital marketing for Trivandrum Technopark IT firms, Ayurveda hospitals and Kovalam beach hotels. SEO and Google Ads to grow your business fast in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-thiruvananthapuram-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184435/pexels-photo-3184435.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Thiruvananthapuram Technopark Ayurveda Kovalam Kerala",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Thiruvananthapuram 2026",
    description: "Digital marketing for Trivandrum Technopark IT firms, Ayurveda hospitals and Kovalam beach hotels. SEO and Google Ads to grow your business fast in 2026.",
    images: ["https://images.pexels.com/photos/3184435/pexels-photo-3184435.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function ThiruvananthapuramPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-thiruvananthapuram-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
