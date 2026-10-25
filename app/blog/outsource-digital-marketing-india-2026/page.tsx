import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Outsource Digital Marketing India 2026",
  description:
    "Find out if outsourcing digital marketing in India is right for your business in 2026. Compare agency costs, freelancer pricing, and in-house team expenses.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/outsource-digital-marketing-india-2026",
  },
  openGraph: {
    title: "Outsource Digital Marketing India 2026",
    description:
      "Find out if outsourcing digital marketing in India is right for your business in 2026. Compare agency costs, freelancer pricing, and in-house team expenses.",
    url: "https://www.mayankdigitallabs.in/blog/outsource-digital-marketing-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/7108454/pexels-photo-7108454.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "outsource digital marketing India - team working on strategy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Outsource Digital Marketing India 2026",
    description:
      "Find out if outsourcing digital marketing in India is right for your business in 2026. Compare agency costs, freelancer pricing, and in-house team expenses.",
    images: [
      "https://images.pexels.com/photos/7108454/pexels-photo-7108454.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "outsource-digital-marketing-india-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
