import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Udaipur 2026",
  description:
    "SEO & Google Ads for Udaipur's luxury hotels, wedding venues, and tour operators. Rank higher in the City of Lakes and attract more direct bookings in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-udaipur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Udaipur 2026 - Luxury Tourism",
    description:
      "SEO & Google Ads for Udaipur's luxury hotels, wedding venues, and tour operators. Rank higher in the City of Lakes and attract more direct bookings in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-udaipur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184337/pexels-photo-3184337.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Udaipur - City of Lakes luxury hotel and wedding venue marketing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Udaipur 2026 - Luxury Tourism",
    description:
      "SEO & Google Ads for Udaipur luxury hotels, wedding venues, and tour operators. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184337/pexels-photo-3184337.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function UdaipurPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-udaipur-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
