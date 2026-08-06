import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Hubli 2026",
  description:
    "Digital marketing agency in Hubli for wholesale traders, logistics firms, and KIADB industries. SEO and Google Ads to grow your Hubli business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hubli-2026",
  },
  openGraph: {
    title: "Digital Marketing Hubli 2026 - Trade, Logistics & Industry",
    description:
      "Digital marketing agency in Hubli for wholesale traders, logistics firms, and KIADB industries. SEO and Google Ads to grow your Hubli business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hubli-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/29057949/pexels-photo-29057949.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Heavy freight truck on an Indian expressway, representing Hubli's logistics and trade corridor role",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Hubli 2026 - Trade, Logistics & Industry",
    description:
      "Digital marketing agency in Hubli for wholesale traders, logistics firms, and KIADB industries. SEO and Google Ads to grow your Hubli business in 2026.",
    images: [
      "https://images.pexels.com/photos/29057949/pexels-photo-29057949.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function HubliPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-hubli-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
