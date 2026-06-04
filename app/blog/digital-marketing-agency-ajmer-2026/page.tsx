import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Ajmer 2026",
  description:
    "SEO & Google Ads for Ajmer's hotels and tour operators near Dargah Sharif and Pushkar. Grow pilgrimage tourism and local business leads online in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ajmer-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Ajmer 2026 - Pilgrimage Tourism",
    description:
      "SEO & Google Ads for Ajmer's hotels and tour operators near Dargah Sharif and Pushkar. Grow pilgrimage tourism and local business leads online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ajmer-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184336/pexels-photo-3184336.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Ajmer - Dargah Sharif pilgrimage tourism and hotel business growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Ajmer 2026 - Pilgrimage Tourism",
    description:
      "SEO & Google Ads for Ajmer hotels near Dargah Sharif and Pushkar. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184336/pexels-photo-3184336.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AjmerPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-ajmer-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
