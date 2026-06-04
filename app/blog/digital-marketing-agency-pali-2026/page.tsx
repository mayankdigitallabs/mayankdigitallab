import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Pali 2026",
  description:
    "SEO & digital marketing for Pali's textile dyeing units and Marwari traders. Generate B2B leads, grow exports, and rank for industrial searches in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pali-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Pali 2026 - Textile Dyeing & B2B",
    description:
      "SEO & digital marketing for Pali's textile dyeing units and Marwari traders. Generate B2B leads, grow exports, and rank for industrial searches in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pali-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184342/pexels-photo-3184342.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Pali - textile dyeing industrial B2B and Marwari business growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Pali 2026 - Textile Dyeing & B2B",
    description:
      "SEO & digital marketing for Pali textile dyeing units and Marwari traders. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184342/pexels-photo-3184342.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function PaliPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-pali-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
