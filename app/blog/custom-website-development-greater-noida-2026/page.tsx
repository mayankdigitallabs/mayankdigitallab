import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Custom Website Dev Greater Noida 2026",
  description: "Custom website development in Greater Noida: what it means, why it beats templates, real costs, and how to hire the right developer for your project in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/custom-website-development-greater-noida-2026",
  },
  openGraph: {
    title: "Custom Website Dev Greater Noida 2026 - Guide",
    description: "Custom website development in Greater Noida: what it means, why it beats templates, real costs, and how to hire the right developer for your project in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/custom-website-development-greater-noida-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3861959/pexels-photo-3861959.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Custom website development Greater Noida - developer at laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Website Dev Greater Noida 2026 - Guide",
    description: "Custom website development in Greater Noida: what it means, why it beats templates, real costs, and how to hire the right developer for your project in 2026.",
    images: ["https://images.pexels.com/photos/3861959/pexels-photo-3861959.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function CustomWebsiteDevelopmentGreaterNoidaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "custom-website-development-greater-noida-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
