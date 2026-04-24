import type { Metadata } from "next";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/data/faqs";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "FAQs | Digital Marketing & SEO | Mayank Digital Labs",
  description: "Answers to common questions about SEO, Google Ads, website development, AI automation pricing, timelines, and delivery at Mayank Digital Labs.",
  alternates: {
    canonical: "/faqs"
  },
  openGraph: {
    title: "FAQs | Mayank Digital Labs",
    description: "Answers to common questions on process, pricing, timelines, and support.",
    url: `${siteConfig.domain}/faqs`,
    type: "website"
  }
};

export default function FAQsPage() {
  return (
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
  );
}

