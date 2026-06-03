import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the Mayank Digital Labs privacy policy covering data collection, usage, cookies, and your rights under India's Digital Personal Data Protection Act 2023.",
  alternates: {
    canonical: `${siteConfig.domain}/privacy-policy`,
  },
  openGraph: {
    title: "Privacy Policy | Mayank Digital Labs",
    description: "How Mayank Digital Labs collects, uses, and protects your personal data.",
    url: `${siteConfig.domain}/privacy-policy`,
    type: "website",
  },
};

const sections = [
  {
    id: "who-we-are",
    heading: "1. Who We Are",
    body: [
      "Mayank Digital Labs is a digital marketing agency providing SEO, paid advertising, website development, social media marketing, and AI automation services.",
      "For the purposes of India's Digital Personal Data Protection Act 2023 (DPDPA) and the Information Technology Act 2000, Mayank Digital Labs acts as the Data Fiduciary for personal data collected through our website and services.",
      "Contact: mayankdigitallab@gmail.com",
    ],
  },
  {
    id: "data-collected",
    heading: "2. Data We Collect",
    body: [
      "Contact form submissions: name, email address, phone number, company name, and the message you send. This data is collected only when you voluntarily submit a form.",
      "Analytics data: pages visited, time on site, browser type, device type, and approximate geographic location (country/city level). This is collected automatically via Google Analytics when you visit our website.",
      "Client service data: For clients engaged on paid services, we may collect billing information, business documents, login credentials (stored securely), and campaign performance data necessary to deliver the services.",
    ],
  },
  {
    id: "how-we-use",
    heading: "3. How We Use Your Data",
    body: [
      "Contact enquiries: to respond to your message, provide a quote, and follow up on your request.",
      "Service delivery: to onboard you as a client, manage campaigns, report performance, and communicate about your projects.",
      "Analytics: to understand which pages and content perform well so we can improve our website.",
      "We do not sell, rent, or trade your personal data to any third party for their own marketing purposes.",
    ],
  },
  {
    id: "cookies",
    heading: "4. Cookies & Tracking",
    body: [
      "Our website uses cookies to enable analytics and improve performance. The main cookies placed are:",
      "Google Analytics (_ga, _gid): track anonymous website usage. These cookies expire after 2 years (_ga) and 24 hours (_gid). Data is processed by Google LLC under their own privacy terms.",
      "You can opt out of Google Analytics tracking by installing the Google Analytics Opt-out Browser Add-on (tools.google.com/dlpage/gaoptout).",
      "You can delete or block cookies in your browser settings at any time. Blocking analytics cookies will not affect your ability to use our website.",
    ],
  },
  {
    id: "third-parties",
    heading: "5. Third-Party Services",
    body: [
      "We use the following third-party tools which may process data on our behalf:",
      "Google Analytics (Google LLC) - website analytics. Google's privacy policy: policies.google.com/privacy",
      "Google Ads & Meta Ads - when we manage campaigns for clients, these platforms process audience and conversion data under their own terms.",
      "WhatsApp Business - for client communication. Messages sent via WhatsApp are subject to Meta's privacy policy.",
      "All third-party processors used for client campaigns are agreed with the client at onboarding. We do not share client data with platforms not covered in the agreed scope of work.",
    ],
  },
  {
    id: "retention",
    heading: "6. Data Retention",
    body: [
      "Contact enquiry data: retained for 12 months from the date of the last communication, then permanently deleted unless you have become a client.",
      "Client service data: retained for the duration of the engagement plus 3 years for accounting and legal purposes, in line with India's tax record requirements.",
      "Analytics data: Google Analytics data is retained for 14 months on Google's servers as per our GA4 settings.",
    ],
  },
  {
    id: "your-rights",
    heading: "7. Your Rights",
    body: [
      "Under India's Digital Personal Data Protection Act 2023 (DPDPA), you have the right to:",
      "Access: request a summary of the personal data we hold about you.",
      "Correction: ask us to correct inaccurate or incomplete data.",
      "Erasure: request deletion of your personal data where we have no legal obligation to retain it.",
      "Grievance redressal: raise a complaint about how we handle your data.",
      "To exercise any of these rights, email mayankdigitallab@gmail.com with the subject line 'Data Request'. We will respond within 30 days.",
    ],
  },
  {
    id: "security",
    heading: "8. Security",
    body: [
      "We take reasonable technical and organisational measures to protect your data against unauthorised access, loss, or misuse. These include password-protected systems, encrypted storage for credentials, and limited staff access on a need-to-know basis.",
      "No method of transmission over the internet is 100% secure. In the event of a data breach that affects your rights, we will notify you within 72 hours of becoming aware of it, as required by law.",
    ],
  },
  {
    id: "children",
    heading: "9. Children's Privacy",
    body: [
      "Our services are not directed at persons under the age of 18. We do not knowingly collect personal data from minors. If you believe a minor has submitted data to us, please contact us immediately and we will delete it.",
    ],
  },
  {
    id: "updates",
    heading: "10. Updates to This Policy",
    body: [
      "We may update this privacy policy periodically to reflect changes in our practices or applicable law. The 'Last Updated' date at the top of this page will reflect the most recent revision.",
      "For material changes, we will notify active clients by email before the change takes effect.",
    ],
  },
  {
    id: "contact",
    heading: "11. Contact & Complaints",
    body: [
      "For privacy-related queries, contact: mayankdigitallab@gmail.com",
      "If you are unsatisfied with our response, you may lodge a complaint with India's Data Protection Board of India once operational under the DPDPA 2023.",
    ],
  },
];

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
        <Container className="max-w-4xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
            <div className="mb-8 flex items-center justify-between border-b border-slate-100 pb-6">
              <h1 className="font-heading text-3xl font-semibold text-ink-900 sm:text-4xl">
                Privacy Policy
              </h1>
              <span className="text-xs text-slate-400 font-mono">Last updated: June 3, 2026</span>
            </div>

            <p className="mb-10 text-slate-600 leading-relaxed">
              This policy explains what personal data Mayank Digital Labs collects, why we collect it,
              how we use it, and your rights under India's Digital Personal Data Protection Act 2023.
            </p>

            <div className="space-y-10">
              {sections.map((s) => (
                <div key={s.id} id={s.id}>
                  <h2 className="font-heading text-xl font-semibold text-ink-900 mb-3">{s.heading}</h2>
                  {s.body.map((para, i) => (
                    <p key={i} className="text-slate-600 leading-relaxed mb-3 last:mb-0">{para}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
