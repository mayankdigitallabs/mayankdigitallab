import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Instrument_Sans, DM_Mono } from "next/font/google";
import { CheckCircle2 } from "lucide-react";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap"
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap"
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Thanks for contacting Mayank Digital Labs. We have received your message and will reply within 24 hours with next steps for your SEO, ads or website project.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/thank-you",
  },
  robots: {
    index: false,
    follow: false,
  },
};

const services = [
  "SEO",
  "AI Automation",
  "Zoho CRM",
  "Web Development",
  "Performance Marketing",
  "WhatsApp Automation",
];

export default function ThankYouPage() {
  return (
    <div
      className={`${fraunces.variable} ${instrumentSans.variable} ${dmMono.variable}`}
      style={{ background: "#faf6ee", minHeight: "70vh" }}
    >
      <div
        className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center sm:py-32"
      >
        <span
          style={{
            fontFamily: "var(--font-dm-mono), monospace",
            fontSize: "11px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "#d4820a",
            marginBottom: "24px",
          }}
        >
          Mayank Digital Labs
        </span>

        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            background: "rgba(212,130,10,0.12)",
            border: "1px solid rgba(212,130,10,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "28px",
          }}
        >
          <CheckCircle2 style={{ width: "36px", height: "36px", color: "#d4820a" }} strokeWidth={1.75} />
        </div>

        <h1
          style={{
            fontFamily: "var(--font-fraunces), serif",
            fontSize: "clamp(1.8rem, 4.5vw, 2.75rem)",
            color: "#1a1208",
            marginBottom: "16px",
            lineHeight: 1.2,
          }}
        >
          Thank You, We Got Your Message
        </h1>

        <p
          style={{
            fontFamily: "var(--font-instrument-sans), sans-serif",
            fontSize: "17px",
            lineHeight: 1.7,
            color: "#72665a",
            maxWidth: "560px",
            marginBottom: "36px",
          }}
        >
          Your details have been received. Our team at Mayank Digital Labs will review your
          message and respond within 24 hours.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            justifyContent: "center",
            marginBottom: "40px",
          }}
        >
          {services.map((service) => (
            <span
              key={service}
              style={{
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: "13px",
                color: "#1a1208",
                background: "rgba(212,130,10,0.08)",
                border: "1px solid #e8dfcd",
                borderRadius: "4px",
                padding: "6px 14px",
              }}
            >
              {service}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-instrument-sans), sans-serif",
              display: "inline-block",
              background: "#d4820a",
              color: "#fff",
              fontWeight: 700,
              padding: "14px 32px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "15px",
            }}
          >
            Back to Home
          </Link>
          <Link
            href="/blog"
            style={{
              fontFamily: "var(--font-instrument-sans), sans-serif",
              color: "#72665a",
              fontSize: "14px",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            Read our latest blog posts
          </Link>
        </div>
      </div>
    </div>
  );
}
