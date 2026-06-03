import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Hostinger Affiliate: 60% Per Sale 2026",
  description: "Hostinger pays up to 60% commission per sale. Learn how to set up your link, get traffic, and earn $100+ monthly with Hostinger affiliate marketing in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-to-do-affiliate-marketing-with-hostinger-2026",
  },
  openGraph: {
    title: "Hostinger Affiliate Marketing 2026: Earn Up to 60%",
    description: "Hostinger pays up to 60% commission per sale. Learn how to set up your link, get traffic, and earn $100+ monthly with Hostinger affiliate marketing in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-do-affiliate-marketing-with-hostinger-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Hostinger affiliate marketing: earn passive income promoting web hosting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hostinger Affiliate Marketing 2026: Earn Up to 60%",
    description: "Hostinger pays up to 60% commission per sale. Learn how to set up your link, get traffic, and earn $100+ monthly with Hostinger affiliate marketing in 2026.",
    images: ["https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "how-to-do-affiliate-marketing-with-hostinger-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
