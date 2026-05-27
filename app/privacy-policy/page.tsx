import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { PageBanner, BannerStatsRight, BannerContactRight } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the Mayank Digital Labs privacy policy covering data collection, usage, cookies, and your rights as a user of our digital marketing services.",
  alternates: {
    canonical: "/privacy-policy"
  },
  openGraph: {
    title: "Privacy Policy | Mayank Digital Labs",
    description: "Privacy policy and data handling information.",
    url: `${siteConfig.domain}/privacy-policy`,
    type: "website"
  }
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        image="https://images.unsplash.com/photo-1614680376408-81e91ffe3db7?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Privacy policy - Mayank Digital Labs data protection"
        label="PRIVACY"
        heading={<>Your data,<br /><span style={{ color: "#d4820a" }}>protected.</span></>}
        subtitle="How we collect, store, and protect your information when you use our services."
      />
      <section className="py-20 sm:py-24">
        <Container className="max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <h1 className="font-heading text-4xl font-semibold text-ink-900">Privacy Policy</h1>
          <p className="mt-3 text-sm text-slate-600">
            This is a placeholder privacy policy. Replace this content with your legal privacy policy text,
            including data collection, storage, contact, and consent details.
          </p>
        </Container>
      </section>
    </>
  );
}
