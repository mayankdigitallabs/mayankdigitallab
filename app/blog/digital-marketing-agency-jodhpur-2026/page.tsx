import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Jodhpur 2026",
  description:
    "SEO & Google Ads for Jodhpur's hotels, tour operators, and handicraft exporters. Rank higher in the Blue City and attract tourists and export buyers in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jodhpur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Jodhpur 2026 - Blue City",
    description:
      "SEO & Google Ads for Jodhpur's hotels, tour operators, and handicraft exporters. Rank higher in the Blue City and attract tourists and export buyers in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jodhpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184333/pexels-photo-3184333.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Jodhpur - Blue City tourism and handicraft export business growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Jodhpur 2026 - Blue City",
    description:
      "SEO & Google Ads for Jodhpur hotels, tour operators, and handicraft exporters. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184333/pexels-photo-3184333.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function JodhpurPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-jodhpur-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
