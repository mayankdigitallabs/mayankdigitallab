import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read the terms and conditions that govern Mayank Digital Labs services: digital marketing, SEO, web development and AI automation. Last updated June 2026.",
  alternates: {
    canonical: `${siteConfig.domain}/terms`,
  },
  openGraph: {
    title: "Terms & Conditions | Mayank Digital Labs",
    description: "Terms and conditions for digital marketing, SEO, web development and AI automation services.",
    url: `${siteConfig.domain}/terms`,
    type: "website",
  },
};

const highlights = [
  { icon: "💳", label: "Payment", value: "50% advance, balance on delivery" },
  { icon: "✏️", label: "Revisions", value: "2 rounds included per phase" },
  { icon: "📅", label: "Notice period", value: "30 days to cancel retainer" },
  { icon: "⚖️", label: "Governing law", value: "Gurugram courts, India" },
];

const sections = [
  {
    id: "services",
    num: "01",
    heading: "Services & Scope",
    body: [
      "Mayank Digital Labs ('we', 'us', 'the Agency') provides digital marketing, search engine optimisation (SEO), Google Ads management, Meta Ads management, social media marketing, website design and development, and AI automation services.",
      "All work is scoped in a written proposal or Statement of Work (SOW) agreed before the engagement begins. Any work outside the agreed scope is subject to a separate change-order and additional fees.",
    ],
  },
  {
    id: "payment",
    num: "02",
    heading: "Payment Terms",
    body: [
      "Monthly retainer services (SEO, Ads management, social media) are billed in advance at the start of each calendar month. Project-based work (websites, automation builds) requires a 50% advance before work begins, with the balance due on delivery.",
      "Invoices are due within 7 days of the invoice date. Overdue accounts accrue interest at 1.5% per month. We reserve the right to pause or terminate services on accounts overdue by more than 15 days.",
      "All prices are quoted in Indian Rupees (INR) unless explicitly stated otherwise. GST at the applicable rate is charged in addition to quoted fees.",
    ],
  },
  {
    id: "revisions",
    num: "03",
    heading: "Revisions & Change Requests",
    body: [
      "Each project phase includes the number of revision rounds stated in the SOW (typically 2 rounds for design and 1 round for development). Additional revisions beyond this are billed at Rs 1,500 per hour.",
      "A revision is defined as a change to previously approved deliverables. New requirements introduced after a phase is approved constitute a change order, not a revision.",
    ],
  },
  {
    id: "timelines",
    num: "04",
    heading: "Timelines & Client Responsibilities",
    body: [
      "Estimated timelines are provided in good faith and depend on timely client input. Delays caused by late content delivery, approvals, or access credentials automatically extend the project timeline without penalty to the Agency.",
      "Clients are responsible for providing: brand assets (logos, images, copy), necessary login credentials (hosting, Google Ads, Google Search Console, Meta Business Manager), timely feedback within 5 business days of each deliverable, and a designated point of contact.",
    ],
  },
  {
    id: "ip",
    num: "05",
    heading: "Intellectual Property",
    body: [
      "Upon receipt of full payment, ownership of all custom deliverables (website code, ad creatives, written content) transfers to the client. Until full payment is received, the Agency retains all intellectual property rights.",
      "The Agency retains the right to display completed work in its portfolio unless the client requests confidentiality in writing before project commencement. Third-party assets (stock images, fonts, plugins) remain subject to their respective licences.",
    ],
  },
  {
    id: "results",
    num: "06",
    heading: "No Guarantee of Results",
    body: [
      "SEO and paid advertising involve third-party platforms (Google, Meta) whose algorithms change without notice. We do not guarantee specific rankings, traffic volumes, lead volumes, or revenue outcomes.",
      "We commit to delivering the agreed services with professional care and industry best practices. Performance benchmarks included in proposals are projections based on historical data, not contractual guarantees.",
    ],
  },
  {
    id: "confidentiality",
    num: "07",
    heading: "Confidentiality",
    body: [
      "Both parties agree to keep confidential any proprietary business information shared during the engagement. This obligation survives termination of the agreement for a period of 2 years.",
      "The Agency will not share client data, campaign performance data, or business strategies with third parties, except as required by law or to subcontractors bound by equivalent confidentiality obligations.",
    ],
  },
  {
    id: "termination",
    num: "08",
    heading: "Termination",
    body: [
      "Either party may terminate a monthly retainer with 30 days' written notice. Project-based contracts may be terminated by the client at any time; fees for work completed to date are non-refundable.",
      "The Agency may terminate immediately for non-payment, breach of these terms, or conduct that is abusive, illegal, or harmful to our staff.",
    ],
  },
  {
    id: "liability",
    num: "09",
    heading: "Limitation of Liability",
    body: [
      "The Agency's total liability for any claim arising from services rendered is limited to the fees paid by the client in the three months preceding the claim.",
      "We are not liable for indirect, consequential, or incidental damages including lost profits, lost data, or business interruption, even if we have been advised of the possibility of such damages.",
    ],
  },
  {
    id: "law",
    num: "10",
    heading: "Governing Law",
    body: [
      "These terms are governed by the laws of India. Any dispute shall be subject to the exclusive jurisdiction of the courts in Gurugram, Haryana, India.",
      "If any provision of these terms is found unenforceable, the remaining provisions continue in full force.",
    ],
  },
  {
    id: "updates",
    num: "11",
    heading: "Updates to These Terms",
    body: [
      "We may update these terms periodically. The 'Last Updated' date at the top of this page reflects the most recent revision. Continued use of our services after an update constitutes acceptance of the revised terms.",
    ],
  },
  {
    id: "contact",
    num: "12",
    heading: "Contact",
    body: [
      "For questions about these terms, email us at hello@mayankdigitallabs.in or use the contact form at mayankdigitallabs.in/contact.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageBanner
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Terms and conditions - Mayank Digital Labs service agreement"
        label="LEGAL"
        heading={<>Terms &amp;<br /><span style={{ color: "#d4820a" }}>Conditions.</span></>}
        subtitle="Service terms governing digital marketing, website development, and AI automation engagements."
      />

      {/* At-a-glance highlights */}
      <section style={{ background: "#faf6ee" }} className="border-b border-amber-100 py-10">
        <Container className="max-w-5xl">
          <p className="text-center text-xs font-mono uppercase tracking-widest text-amber-700 mb-6">At a glance</p>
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

            {/* Sticky TOC - desktop */}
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
                  Please read these terms carefully before engaging Mayank Digital Labs for any service.
                  By signing a proposal, making a payment, or commencing work, you agree to be bound by these terms.
                </p>
              </div>

              {sections.map((s) => (
                <div
                  key={s.id}
                  id={s.id}
                  className="rounded-2xl bg-white border border-slate-100 shadow-sm p-7 sm:p-8 scroll-mt-24"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <span
                      className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold font-mono text-white"
                      style={{ background: "#d4820a" }}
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
              ))}

              {/* Contact CTA */}
              <div
                className="rounded-2xl p-7 sm:p-8 text-center"
                style={{ background: "#1a1208" }}
              >
                <p className="text-[11px] font-mono uppercase tracking-widest mb-3" style={{ color: "#d4820a" }}>
                  Questions?
                </p>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  If you have any questions about these terms before signing up, we're happy to walk you through them.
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
