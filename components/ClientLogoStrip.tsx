import {
  Building2,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Briefcase,
  Factory,
  Home,
  Code2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

/**
 * Client Logo Strip
 * ─────────────────
 * Auto-scrolling marquee showing who we work with.
 *
 * RIGHT NOW: shows industry-type "logo cards" as social proof.
 *
 * TO SWAP TO REAL CLIENT LOGOS LATER:
 * 1. Drop logo PNG/SVG files into /public/logos/ (e.g. /public/logos/acme.svg)
 * 2. Replace the `items` array below with entries like:
 *    { type: "image", src: "/logos/acme.svg", alt: "Acme Corp" }
 * 3. Tweak the rendering block further down (marked with "RENDER") to use
 *    <img> for image items while keeping text fallback for unfilled slots.
 *
 * That's it — animation + layout stay the same.
 */

type LogoItem = {
  type: "text";
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

const items: LogoItem[] = [
  { type: "text", label: "Real Estate", icon: Building2 },
  { type: "text", label: "E-Commerce", icon: ShoppingBag },
  { type: "text", label: "Coaching & Education", icon: GraduationCap },
  { type: "text", label: "Healthcare", icon: HeartPulse },
  { type: "text", label: "B2B Services", icon: Briefcase },
  { type: "text", label: "Manufacturing", icon: Factory },
  { type: "text", label: "Local Services", icon: Home },
  { type: "text", label: "SaaS & Startups", icon: Code2 },
];

/* Duplicated for seamless marquee loop */
const marqueeItems = [...items, ...items];

export function ClientLogoStrip() {
  return (
    <section className="relative overflow-hidden border-y border-slate-200 bg-white py-10">
      {/* Inline keyframes — works in server components without Tailwind config changes */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes mdl-marquee {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .mdl-marquee-track {
            animation: mdl-marquee 30s linear infinite;
          }
          .mdl-marquee-wrap:hover .mdl-marquee-track {
            animation-play-state: paused;
          }
        `,
        }}
      />

      <Container>
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Trusted by growing businesses across
        </p>
      </Container>

      {/* Marquee area — full bleed so logos slide off-screen */}
      <div className="mdl-marquee-wrap relative">
        {/* Left/right fade masks for a premium look */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />

        <div className="mdl-marquee-track flex w-max gap-4 px-4">
          {/* RENDER */}
          {marqueeItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.label}-${i}`}
                className="group inline-flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-6 py-4 shadow-sm transition hover:border-brand-300 hover:shadow-md"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-sm shadow-brand-600/25 transition group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-heading text-base font-semibold tracking-tight text-ink-900 whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
