import type { Metadata } from "next";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/data/faqs";
import { defaultOgImage, siteConfig } from "@/data/site";
import { PageBanner, BannerStatsRight, BannerContactRight } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "FAQs | Digital Marketing & SEO",
  description: "Common questions answered: SEO, Google Ads, web development, AI automation, pricing, timelines, and delivery. Mayank Digital Labs - ask us anything.",
  alternates: {
    canonical: "/faqs"
  },
  openGraph: {
    images: [defaultOgImage],
    title: "FAQs | Mayank Digital Labs",
    description: "Answers to common questions on process, pricing, timelines, and support.",
    url: `${siteConfig.domain}/faqs`,
    type: "website"
  }
};

export default function FAQsPage() {
  return (
    <>
      <PageBanner
        image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Frequently asked questions - Mayank Digital Labs digital marketing agency"
        label="FAQs"
        heading={<>Your questions,<br /><span style={{ color: "#d4820a" }}>answered.</span></>}
        subtitle="Common questions about process, pricing, communication, timelines, and deliverables."
      />
      <section className="py-20 sm:py-24">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently asked questions"
            description="Answers to common questions about process, pricing, communication, and deliverables."
          />
          <FAQAccordion items={homeFaqs} />
        </Container>
      </section>
    </>
  );
}

