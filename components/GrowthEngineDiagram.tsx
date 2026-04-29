import { Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";

// ── Fixed-pixel canvas (no scaling surprises) ─────────────────
const W = 1100;   // diagram width  in px
const H = 580;    // diagram height in px

type Pt = { x: number; y: number };
type LabelPt = Pt & { label: string };

// ── Node centres (px) ─────────────────────────────────────────
const C:  Pt = { x: 510, y: 285 };   // Mayank Digital Labs (centre)
const WD: Pt = { x: 280, y: 182 };   // Website Design
const DM: Pt = { x: 850, y: 182 };   // Digital Marketing
const GD: Pt = { x: 280, y: 390 };   // Graphic Design
const AU: Pt = { x: 850, y: 390 };   // Automation

// WD children — 150 px spacing, symmetric around WD.x=280
const wdLeaves: LabelPt[] = [
  { x: 55,  y: 52, label: "Website & AMC" },
  { x: 205, y: 52, label: "Custom Web Apps" },
  { x: 355, y: 52, label: "E-Commerce Store" },
  { x: 505, y: 52, label: "Speed & SEO Opt." },
];  // centre = (55+505)/2 = 280 ✓

// DM children — 100 px spacing, symmetric around DM.x=850
const dmLeaves: LabelPt[] = [
  { x: 650, y: 52, label: "SEO" },
  { x: 750, y: 52, label: "Google Ads" },
  { x: 850, y: 52, label: "Meta Ads" },
  { x: 950, y: 52, label: "Growth Ads" },
  { x: 1050, y: 52, label: "Analytics" },
];  // centre = (650+1050)/2 = 850 ✓

// GD children — same x spread as WD
const gdLeaves: LabelPt[] = [
  { x: 55,  y: 518, label: "Video Reel Editing" },
  { x: 205, y: 518, label: "Brand Identity Kit" },
  { x: 355, y: 518, label: "UI/UX Design (Figma)" },
  { x: 505, y: 518, label: "Brochure & Print" },
];

// AU children — 2-column × 3-row grid (270 px between columns), symmetric around AU.x=850
const AU_L = 715;
const AU_R = 985;
const auLeaves: LabelPt[] = [
  { x: AU_L, y: 450, label: "Email Drip Sequences" },
  { x: AU_R, y: 450, label: "CRM Automation" },
  { x: AU_L, y: 506, label: "Lead Gen Automation" },
  { x: AU_R, y: 506, label: "WhatsApp Auto-Reply" },
  { x: AU_L, y: 562, label: "AI Chatbot Integration" },
  { x: AU_R, y: 562, label: "Reporting Dashboard" },
];

const categories = [
  { pt: WD, label: "Website Design",    leaves: wdLeaves },
  { pt: DM, label: "Digital Marketing", leaves: dmLeaves },
  { pt: GD, label: "Graphic Design",    leaves: gdLeaves },
  { pt: AU, label: "Automation",        leaves: auLeaves },
];

const L = (a: Pt, b: Pt) => `M ${a.x} ${a.y} L ${b.x} ${b.y}`;

const mobileGroups = [
  { title: "Website Design",    items: ["Website & AMC","Custom Web Apps","E-Commerce Store","Speed & SEO Opt."] },
  { title: "Digital Marketing", items: ["SEO","Google Ads","Meta Ads","Growth Ads","Analytics"] },
  { title: "Graphic Design",    items: ["Video Reel Editing","Brand Identity Kit","UI/UX Design (Figma)","Brochure & Print"] },
  { title: "Automation",        items: ["Email Drip Sequences","CRM Automation","Lead Gen Automation","WhatsApp Auto-Reply","AI Chatbot Integration","Reporting Dashboard"] },
];

export function GrowthEngineDiagram() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-brand-50/40 py-16 sm:py-20">
      {/* Subtle dot grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(56,93,247,0.10) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes mdl-dash  { to { stroke-dashoffset: -20; } }
        @keyframes mdl-pulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(99,102,241,.5), 0 0 40px rgba(99,102,241,.25); }
          50%      { box-shadow: 0 0 0 14px rgba(99,102,241,0), 0 0 60px rgba(99,102,241,.5); }
        }
        .mdl-dash  { animation: mdl-dash 1.6s linear infinite; }
        .mdl-pulse { animation: mdl-pulse 2.6s ease-in-out infinite; }
      `}} />

      <Container className="relative">
        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-brand-300/50 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
            How It All Connects
          </p>
          <h2 className="font-heading text-3xl font-bold text-ink-900 sm:text-4xl">
            Your complete growth stack,{" "}
            <span className="bg-gradient-to-r from-brand-500 to-cyan-500 bg-clip-text text-transparent">
              one connected system
            </span>
          </h2>
        </div>

        {/* ── DESKTOP: fixed-pixel diagram ── */}
        <div className="hidden md:block overflow-x-auto pb-2">
          <div className="relative mx-auto" style={{ width: W, height: H }}>

            {/* SVG lines */}
            <svg
              className="absolute inset-0"
              width={W}
              height={H}
              aria-hidden
            >
              {/* Center → category: solid */}
              {categories.map(({ pt, label }) => (
                <path key={`c-${label}`} d={L(C, pt)}
                  stroke="rgba(129,140,248,0.75)" strokeWidth="2.5" fill="none" />
              ))}
              {/* Category → leaves: dashed animated */}
              {categories.map(({ pt, label, leaves }) =>
                leaves.map((lf, i) => (
                  <path key={`${label}-${i}`} d={L(pt, lf)}
                    stroke="rgba(129,140,248,0.55)" strokeWidth="1.5"
                    strokeDasharray="4 6" fill="none" className="mdl-dash"
                    style={{ animationDelay: `${i * 0.15}s` }} />
                ))
              )}
              {/* Dot at each leaf */}
              {categories.flatMap(({ leaves }) =>
                leaves.map((lf) => (
                  <circle key={`${lf.x}-${lf.y}`} cx={lf.x} cy={lf.y} r="3"
                    fill="rgba(129,140,248,0.6)" />
                ))
              )}
            </svg>

            {/* Center node */}
            <div className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              style={{ left: C.x, top: C.y }}>
              <div className="mdl-pulse rounded-2xl border border-indigo-300/50 bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-700 px-6 py-4 text-center shadow-2xl">
                <Zap className="mx-auto mb-1 h-4 w-4 text-indigo-200" />
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-indigo-200">Mayank Digital</p>
                <p className="font-heading text-xl font-bold text-white leading-tight">Labs</p>
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-indigo-200">Growth Engine</p>
              </div>
            </div>

            {/* Category nodes */}
            {categories.map(({ pt, label }) => (
              <div key={label} className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                style={{ left: pt.x, top: pt.y }}>
                <div className="rounded-xl border border-indigo-400/50 bg-gradient-to-br from-indigo-600 to-indigo-700 px-4 py-2 shadow-lg">
                  <span className="text-sm font-bold text-white whitespace-nowrap">{label}</span>
                </div>
              </div>
            ))}

            {/* Leaf nodes */}
            {categories.flatMap(({ leaves }) =>
              leaves.map((lf) => (
                <div key={`${lf.x}-${lf.y}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{ left: lf.x, top: lf.y }}>
                  <div className="rounded-lg border border-indigo-400/60 bg-[#1a2860] px-3 py-1.5 shadow-md">
                    <span className="whitespace-nowrap text-[11px] font-semibold text-slate-100">
                      {lf.label}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ── MOBILE ── */}
        <div className="space-y-4 md:hidden">
          <div className="mb-6 rounded-2xl border border-indigo-300/40 bg-gradient-to-br from-indigo-500 to-indigo-700 p-4 text-center shadow-xl">
            <p className="text-[9px] font-bold uppercase tracking-widest text-indigo-200">Mayank Digital</p>
            <p className="font-heading text-2xl font-bold text-white">Labs</p>
            <p className="text-[9px] font-semibold uppercase tracking-widest text-indigo-200">Growth Engine</p>
          </div>
          {mobileGroups.map((group) => (
            <div key={group.title} className="rounded-xl border border-indigo-500/30 bg-[#111d4a] p-4">
              <p className="mb-3 text-sm font-bold text-indigo-300">{group.title}</p>
              <div className="grid grid-cols-2 gap-2">
                {group.items.map((item) => (
                  <div key={item} className="rounded-lg border border-indigo-500/25 bg-[#162156] px-2.5 py-1.5">
                    <span className="text-xs font-medium text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
