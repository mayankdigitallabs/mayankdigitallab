import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Top 10 Digital Marketing Agencies in Gurugram 2026",
  description: "Compare the top 10 digital marketing agencies in Gurugram 2026. Services, pricing, and who each agency is best for — find the right fit for your business.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/top-digital-marketing-agencies-gurugram-2026",
  },
  openGraph: {
    title: "Top 10 Digital Marketing Agencies Gurugram 2026",
    description: "Compare the top 10 digital marketing agencies in Gurugram 2026. Services, pricing, and who each agency is best for — find the right fit for your business.",
    url: "https://www.mayankdigitallabs.in/blog/top-digital-marketing-agencies-gurugram-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Top digital marketing agencies in Gurugram 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Top 10 Digital Marketing Agencies Gurugram 2026",
    description: "Compare the top 10 digital marketing agencies in Gurugram 2026. Find the right fit for your business.",
    images: ["https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "top-digital-marketing-agencies-gurugram-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
