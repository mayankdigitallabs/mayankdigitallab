import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Ghaziabad",
  description:
    "Looking for a digital marketing agency in Ghaziabad? Compare services, pricing, channels, and what results local businesses can realistically expect in 2026.",
  keywords: [
    "digital marketing agency ghaziabad",
    "digital marketing company ghaziabad",
    "best digital marketing ghaziabad",
    "online marketing ghaziabad",
    "digital marketing services ghaziabad",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ghaziabad-2026",
  },
  openGraph: {
    title:
      "Digital Marketing Agency in Ghaziabad: 2026 Service Guide",
    description:
      "Looking for a digital marketing agency in Ghaziabad? Compare services, pricing, channels, and what results local businesses can realistically expect in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ghaziabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6476785/pexels-photo-6476785.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Ghaziabad digital marketing agency team reviewing campaign results at conference table",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Ghaziabad 2026",
    description:
      "Looking for a digital marketing agency in Ghaziabad? Compare services, pricing, channels, and what results local businesses can realistically expect in 2026.",
    images: [
      "https://images.pexels.com/photos/6476785/pexels-photo-6476785.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-ghaziabad-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
