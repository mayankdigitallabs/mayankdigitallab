import type { Metadata } from "next";
import { ReactNode } from "react";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Admin Panel | mayankdigitallab",
  description: "Administrative access for content and lead management.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: absoluteUrl("/admin/login"),
  },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return children;
}
