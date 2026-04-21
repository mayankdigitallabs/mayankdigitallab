import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "E-Commerce Development in Noida 2026 — Launch Your Online Store",
  description: "Everything you need to know about e-commerce development in Noida — platforms, costs, features, and how to launch a successful online store in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ecommerce-development-noida-2026",
  },
  openGraph: {
    title: "E-Commerce Development in Noida 2026 — Launch Your Online Store",
    description: "Everything about e-commerce development in Noida — platforms, costs, features, and how to launch fast in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ecommerce-development-noida-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/5632381/pexels-photo-5632381.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "E-commerce development Noida — shopping cart on mobile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Development Noida 2026",
    description: "Everything about e-commerce development in Noida — platforms, costs, and how to launch fast in 2026.",
    images: ["https://images.pexels.com/photos/5632381/pexels-photo-5632381.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function EcommerceDevelopmentNoidaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ecommerce-development-noida-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
