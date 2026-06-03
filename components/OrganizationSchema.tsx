// components/OrganizationSchema.tsx
// Add this to your root layout.tsx inside <head> via Next.js Script

import Script from "next/script";

const orgSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://mayankdigitallabs.in/#organization",
      name: "Mayank Digital Lab",
      url: "https://mayankdigitallabs.in",
      logo: {
        "@type": "ImageObject",
        url: "https://mayankdigitallabs.in/logo.svg",
      },
      description:
        "AI automation, SEO and digital marketing agency based in Noida, India. We help startups and businesses grow with AI workflows, content systems, and performance marketing.",
      foundingDate: "2024",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      areaServed: ["India", "United Kingdom", "United States", "United Arab Emirates"],
      serviceType: [
        "AI Automation",
        "SEO & Content Marketing",
        "Web Development",
        "Performance Marketing",
        "WhatsApp Automation",
      ],
      sameAs: [
        "https://www.linkedin.com/company/mayankdigital-lab-6847b6401/",
        "https://www.instagram.com/mayankdigitallabs/",
        "https://www.facebook.com/mayankdigitallabs",
        "https://twitter.com/mayankdiglab",
        "https://github.com/mayankdigitallab",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://mayankdigitallabs.in/#website",
      name: "Mayank Digital Lab",
      url: "https://mayankdigitallabs.in",
      description: "AI automation and digital marketing agency - Noida, India",
      inLanguage: "en",
      publisher: {
        "@id": "https://mayankdigitallabs.in/#organization",
      },
    },
  ],
};

export default function OrganizationSchema() {
  return (
    <Script
      id="org-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
    />
  );
}
