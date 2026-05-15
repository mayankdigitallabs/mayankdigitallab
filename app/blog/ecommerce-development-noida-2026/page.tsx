import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "E-Commerce Development Noida 2026 | Mayank Digital Lab",
  description: "E-commerce development in Noida: compare platforms, real costs, and must-have features to get a clear plan and launch your successful online store in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ecommerce-development-noida-2026",
  },
  openGraph: {
    title: "E-Commerce Dev Noida 2026: Launch Online Store",
    description: "E-commerce development in Noida: compare platforms, costs, must-have features, and get a clear plan to launch your online store fast in 2026.",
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
    description: "E-commerce development in Noida: compare platforms, costs, must-have features, and get a clear plan to launch your online store fast in 2026.",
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
