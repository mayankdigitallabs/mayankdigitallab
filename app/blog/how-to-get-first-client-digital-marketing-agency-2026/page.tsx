import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Get Your First Client for a Digital Marketing Agency (2026)",
  description:
    "Learn how to get your first client for a digital marketing agency in 2026. Proven strategies, cold outreach tips, and free tools to land clients fast.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/how-to-get-first-client-digital-marketing-agency-2026",
  },
  openGraph: {
    title:
      "How to Get Your First Client for a Digital Marketing Agency (2026)",
    description:
      "Learn how to get your first client for a digital marketing agency in 2026. Proven strategies, cold outreach tips, and free tools to land clients fast.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-get-first-client-digital-marketing-agency-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "How to get first digital marketing agency client 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "How to Get Your First Client for a Digital Marketing Agency (2026)",
    description:
      "Proven strategies to land your first digital marketing client fast in 2026.",
    images: [
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "how-to-get-first-client-digital-marketing-agency-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
