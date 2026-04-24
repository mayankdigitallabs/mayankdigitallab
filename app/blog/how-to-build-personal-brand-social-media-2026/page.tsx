import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Build a Personal Brand on Social Media in 2026 [Step-by-Step]",
  description:
    "Learn how to build a personal brand on social media in 2026. Step-by-step guide to grow your audience, attract clients, and become an authority in your niche.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/how-to-build-personal-brand-social-media-2026",
  },
  openGraph: {
    title:
      "How to Build a Personal Brand on Social Media in 2026 [Step-by-Step]",
    description:
      "Learn how to build a personal brand on social media in 2026. Step-by-step guide to grow your audience, attract clients, and become an authority in your niche.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-build-personal-brand-social-media-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3153201/pexels-photo-3153201.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "how to build personal brand on social media 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Build a Personal Brand on Social Media in 2026",
    description:
      "Step-by-step guide to building a powerful personal brand on social media in 2026.",
    images: [
      "https://images.pexels.com/photos/3153201/pexels-photo-3153201.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "how-to-build-personal-brand-social-media-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
