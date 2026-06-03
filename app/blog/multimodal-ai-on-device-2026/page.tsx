import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Multimodal AI on Device 2026",
  description: "On-device AI runs text, voice & image processing inside your phone chip privately - no internet needed. Apple, Qualcomm & Google chips explained for 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/multimodal-ai-on-device-2026" },
  openGraph: {
    title: "Multimodal AI on Device: AI in Phone Chips 2026",
    description: "On-device AI runs text, voice & image processing inside your phone chip privately - no internet needed. Apple, Qualcomm & Google chips explained for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/multimodal-ai-on-device-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/9649205/pexels-photo-9649205.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "multimodal AI on device 2026 - AI running locally inside smartphone chip" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Multimodal AI on Device: AI in Phone Chips 2026",
    description: "On-device AI runs text, voice & image processing inside your phone chip privately - no internet needed. Apple, Qualcomm & Google chips explained for 2026.",
    images: ["https://images.pexels.com/photos/9649205/pexels-photo-9649205.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "multimodal-ai-on-device-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
