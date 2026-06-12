import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Gurugram Digital Marketing Agency 2026",
  description: "How to choose a digital marketing agency in Gurugram: 7 questions to ask, red flags to avoid and what real results look like. Free agency audit checklist 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/choose-digital-marketing-agency-gurugram-2026",
  },
  openGraph: {
    title: "How to Choose a Digital Marketing Agency in Gurugram 2026",
    description: "How to choose a digital marketing agency in Gurugram: 7 questions to ask, red flags to avoid and what real results look like. Free agency audit checklist 2026.",
    url: "https://www.mayankdigitallabs.in/blog/choose-digital-marketing-agency-gurugram-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6476260/pexels-photo-6476260.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Business team choosing a digital marketing agency in Gurugram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Choose a Digital Marketing Agency in Gurugram 2026",
    description: "How to choose a digital marketing agency in Gurugram: 7 questions to ask, red flags to avoid and what real results look like. Free agency audit checklist 2026.",
    images: [
      "https://images.pexels.com/photos/6476260/pexels-photo-6476260.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    creator: "@mayankdigitallabs",
  },
};

export default function ChooseAgencyGurugramPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "choose-digital-marketing-agency-gurugram-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
