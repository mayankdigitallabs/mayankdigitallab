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

const highlights = [
  { icon: "🔒", label: "Data sold?", value: "Never — not to anyone" },
  { icon: "🍪", label: "Cookies", value: "Google Analytics only" },
  { icon: "🗂️", label: "Retention", value: "12 months for enquiries" },
  { icon: "📬", label: "Data requests", value: "Responded within 30 days" },
];

const sections = [
  {
    id: "who-we-are",
    num: "01",
    heading: "Who We Are",
    color: "#4f46e5",
    body: [
      "Mayank Digital Labs is a digital marketing agency providing SEO, paid advertising, website development, social media marketing, and AI automation services.",
      "For the purposes of India's Digital Personal Data Protection Act 2023 (DPDPA) and the Information Technology Act 2000, Mayank Digital Labs acts as the Data Fiduciary for personal data collected through our website and services.",
      "Contact: mayankdigitallab@gmail.com",
    ],
  },
  {
    id: "data-collected",
    num: "02",
    heading: "Data We Collect",
    color: "#0891b2",
    body: [
      "Contact form submissions: name, email address, phone number, company name, and the message you send. This data is collected only when you voluntarily submit a form.",
      "Analytics data: pages visited, time on site, browser type, device type, and approximate geographic location (country/city level). This is collected automatically via Google Analytics when you visit our website.",
      "Client service data: For clients engaged on paid services, we may collect billing information, business documents, login credentials (stored securely), and campaign performance data necessary to deliver the services.",
    ],
  },
  {
    id: "how-we-use",
    num: "03",
    heading: "How We Use Your Data",
    color: "#059669",
    body: [
      "Contact enquiries: to respond to your message, provide a quote, and follow up on your request.",
      "Service delivery: to onboard you as a client, manage campaigns, report performance, and communicate about your projects.",
      "Analytics: to understand which pages and content perform well so we can improve our website.",
      "We do not sell, rent, or trade your personal data to any third party for their own marketing purposes.",
    ],
  },
  {
    id: "cookies",
    num: "04",
    heading: "Cookies & Tracking",
    color: "#d97706",
    body: [
      "Our website uses cookies to enable analytics and improve performance. The main cookies placed are:",
      "Google Analytics (_ga, _gid): track anonymous website usage. These cookies expire after 2 years (_ga) and 24 hours (_gid). Data is processed by Google LLC under their own privacy terms.",
      "You can opt out of Google Analytics tracking by installing the Google Analytics Opt-out Browser Add-on (tools.google.com/dlpage/gaoptout).",
      "You can delete or block cookies in your browser settings at any time. Blocking analytics cookies will not affect your ability to use our website.",
    ],
  },
  {
    id: "third-parties",
    num: "05",
    heading: "Third-Party Services",
    color: "#7c3aed",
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
    num: "06",
    heading: "Data Retention",
    color: "#0891b2",
    body: [
      "Contact enquiry data: retained for 12 months from the date of the last communication, then permanently deleted unless you have become a client.",
      "Client service data: retained for the duration of the engagement plus 3 years for accounting and legal purposes, in line with India's tax record requirements.",
      "Analytics data: Google Analytics data is retained for 14 months on Google's servers as per our GA4 settings.",
    ],
  },
  {
    id: "your-rights",
    num: "07",
    heading: "Your Rights",
    color: "#059669",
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
    num: "08",
    heading: "Security",
    color: "#dc2626",
    body: [
      "We take reasonable technical and organisational measures to protect your data against unauthorised access, loss, or misuse. These include password-protected systems, encrypted storage for credentials, and limited staff access on a need-to-know basis.",
      "No method of transmission over the internet is 100% secure. In the event of a data breach that affects your rights, we will notify you within 72 hours of becoming aware of it, as required by law.",
    ],
  },
  {
    id: "children",
    num: "09",
    heading: "Children's Privacy",
    color: "#d4820a",
    body: [
      "Our services are not directed at persons under the age of 18. We do not knowingly collect personal data from minors. If you believe a minor has submitted data to us, please contact us immediately and we will delete it.",
    ],
  },
  {
    id: "updates",
    num: "10",
    heading: "Updates to This Policy",
    color: "#4f46e5",
    body: [
      "We may update this privacy policy periodically to reflect changes in our practices or applicable law. The 'Last Updated' date at the top of this page will reflect the most recent revision.",
      "For material changes, we will notify active clients by email before the change takes effect.",
    ],
  },
  {
    id: "contact",
    num: "11",
    heading: "Contact & Complaints",
    color: "#059669",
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

      {/* DPDPA compliance banner */}
      <div style={{ background: "#1a1208" }} className="py-4 border-b border-amber-900/30">
        <Container className="max-w-5xl">
          <p className="text-center text-xs text-amber-400 font-mono tracking-wide">
            This policy complies with India's Digital Personal Data Protection Act 2023 (DPDPA) and the Information Technology Act 2000
          </p>
        </Container>
      </div>

      {/* At-a-glance highlights */}
      <section style={{ background: "#faf6ee" }} className="border-b border-amber-100 py-10">
        <Container className="max-w-5xl">
          <p className="text-center text-xs font-mono uppercase tracking-widest text-amber-700 mb-6">Key facts</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl bg-white border border-amber-100 shadow-sm p-5 text-center"
              >
                <div className="text-2xl mb-2">{h.icon}</div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-1">{h.label}</p>
                <p className="text-sm font-semibold text-slate-800 leading-snug">{h.value}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Main content */}
      <section style={{ background: "#faf6ee" }} className="py-20 sm:py-24">
        <Container className="max-w-5xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">

            {/* Sticky TOC — desktop */}
            <aside className="hidden lg:block lg:w-56 shrink-0">
              <div className="sticky top-24 rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
                <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-4">Contents</p>
                <nav className="flex flex-col gap-1">
                  {sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="text-xs text-slate-500 hover:text-amber-700 py-0.5 transition-colors leading-snug"
                    >
                      {s.num}. {s.heading}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Sections */}
            <div className="flex-1 flex flex-col gap-5">
              {/* Header card */}
              <div className="rounded-2xl bg-white border border-amber-100 shadow-sm p-7 sm:p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-amber-700">
                    Mayank Digital Labs
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Last updated: June 3, 2026</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm">
                  This policy explains what personal data Mayank Digital Labs collects, why we collect it,
                  how we use it, and your rights under India's Digital Personal Data Protection Act 2023.
                </p>
              </div>

              {sections.map((s) => (
                <div
                  key={s.id}
                  id={s.id}
                  className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden scroll-mt-24"
                >
                  {/* Coloured top accent bar */}
                  <div className="h-1 w-full" style={{ background: s.color }} />
                  <div className="p-7 sm:p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <span
                        className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold font-mono text-white"
                        style={{ background: s.color }}
                      >
                        {s.num}
                      </span>
                      <h2 className="font-heading text-lg font-semibold text-slate-900 pt-1">{s.heading}</h2>
                    </div>
                    <div className="pl-[52px] flex flex-col gap-3">
                      {s.body.map((para, i) => (
                        <p key={i} className="text-slate-600 leading-relaxed text-sm">{para}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Contact CTA */}
              <div
                className="rounded-2xl p-7 sm:p-8 text-center"
                style={{ background: "#1a1208" }}
              >
                <p className="text-[11px] font-mono uppercase tracking-widest mb-3" style={{ color: "#d4820a" }}>
                  Data request or complaint?
                </p>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  Email us at <span className="text-amber-400">mayankdigitallab@gmail.com</span> with
                  the subject line "Data Request". We respond within 30 days.
                </p>
                <a
                  href="/contact#lead-form"
                  className="inline-block rounded-lg px-6 py-3 text-sm font-semibold text-white"
                  style={{ background: "#d4820a" }}
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
