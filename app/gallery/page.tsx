import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Gallery | Creative Design Work",
  description:
    "Mayank Digital Labs portfolio: website designs, social media creatives, Google Ads visuals, branding assets, and UI/UX work for real client campaigns.",
  alternates: {
    canonical: "/gallery"
  },
  openGraph: {
    title: "Gallery | Mayank Digital Labs",
    description: "Creative assets, ad snapshots, and brand visuals built for growth-focused brands.",
    url: `${siteConfig.domain}/gallery`,
    type: "website"
  }
};

export default function GalleryPage() {
  return (
    <div>
      <section className="bg-ink-900 pb-16 pt-20 text-white sm:pt-24">
        <Container className="max-w-4xl">
          <p className="mb-4 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
            Gallery
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            Creative assets and growth campaign snapshots
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
            Explore website concepts, social media visuals, ad screenshots, and branding systems built by
            Mayank Digital Labs for modern digital brands.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Visual Work"
            title="Filter by category and open any image in lightbox view"
            description="All images are placeholders and can be replaced easily from the gallery data file."
          />
          <GalleryGrid />
        </Container>
      </section>

      <section className="bg-mist-100 py-14">
        <Container className="max-w-4xl">
          <h2 className="font-heading text-2xl font-semibold text-ink-900 sm:text-3xl">
            What we design and build
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Our creative work spans website design, social media visuals, Google and Meta ad creatives,
            branding systems, and UI/UX mockups for client campaigns. Every piece is built with a
            performance goal in mind — not just aesthetics.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Website projects include landing pages, multi-page business sites, and full e-commerce
            builds using Next.js, WordPress, and Shopify. Social media creatives are optimised for
            each platform — square for Instagram, horizontal for Facebook, and vertical for Reels and
            Stories. Ad visuals follow platform-specific guidelines for Google Display and Meta feed.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Branding work includes logo design, brand color palette creation, typography selection,
            and brand guidelines documentation. All deliverables are handed over in editable formats
            so clients can update assets independently. If you would like to discuss a creative
            project, visit the contact page or book a free strategy call.
          </p>
        </Container>
      </section>
    </div>
  );
}

