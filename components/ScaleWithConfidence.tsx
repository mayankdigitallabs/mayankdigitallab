import { Container } from "@/components/ui/Container";

/**
 * Scale With Confidence
 * ─────────────────────
 * Stripe-inspired hero stat band with animated flowing wave ribbons
 * in the background and content (headline + 3 big stat numbers) layered
 * over the top.
 *
 * Wave effect: multiple SVG paths with animated dash offset + subtle
 * vertical oscillation + gradient stroke to mimic the flowing ribbon.
 */

const stats = [
  { value: "150+", label: "Projects delivered worldwide" },
  { value: "40+", label: "Happy clients across 12 countries" },
  { value: "4.9★", label: "Average client rating" },
];

export function ScaleWithConfidence() {
  return (
    <section className="relative overflow-hidden bg-[#0a0420] py-20 text-white sm:py-28">
      {/* Inline CSS for animated waves */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes mdl-wave-flow {
            to { stroke-dashoffset: -2000; }
          }
          @keyframes mdl-wave-sway {
            0%, 100% { transform: translateY(0) scaleY(1); }
            50%      { transform: translateY(-8px) scaleY(1.03); }
          }
          @keyframes mdl-glow-pulse {
            0%, 100% { opacity: 0.5; }
            50%      { opacity: 0.9; }
          }
          .mdl-wave-line {
            animation: mdl-wave-flow 18s linear infinite;
          }
          .mdl-wave-group {
            transform-origin: center;
            animation: mdl-wave-sway 8s ease-in-out infinite;
          }
          .mdl-wave-glow {
            animation: mdl-glow-pulse 4s ease-in-out infinite;
          }
        `,
        }}
      />

      {/* Background glow blobs */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-fuchsia-600/20 blur-3xl mdl-wave-glow" />
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl mdl-wave-glow" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/30 blur-3xl" />

      {/* Animated wave ribbon — behind content */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1600 600"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="mdl-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#f59e0b" stopOpacity="0.0" />
            <stop offset="15%"  stopColor="#f59e0b" stopOpacity="0.7" />
            <stop offset="45%"  stopColor="#d4820a" stopOpacity="0.9" />
            <stop offset="55%"  stopColor="#a855f7" stopOpacity="1"   />
            <stop offset="85%"  stopColor="#8b5cf6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
          </linearGradient>
          <filter id="mdl-wave-blur">
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
        </defs>

        {/* Stack of wave lines — each slightly offset vertically for ribbon depth */}
        <g className="mdl-wave-group" filter="url(#mdl-wave-blur)">
          {Array.from({ length: 40 }).map((_, i) => {
            const offset = i * 3;
            const amp = 120 - i * 1.5;
            const yBase = 320 + (i - 20) * 2;
            return (
              <path
                key={i}
                d={`M -200 ${yBase}
                    C 200 ${yBase - amp}, 600 ${yBase + amp}, 800 ${yBase}
                    S 1400 ${yBase - amp}, 1800 ${yBase}`}
                stroke="url(#mdl-wave-grad)"
                strokeWidth="1"
                fill="none"
                strokeOpacity={0.85 - i * 0.018}
                strokeDasharray="1600 400"
                strokeDashoffset={-offset * 40}
                className="mdl-wave-line"
                style={{ animationDelay: `${i * -0.15}s` }}
              />
            );
          })}
        </g>

        {/* Central crossing bright highlight */}
        <ellipse
          cx="800"
          cy="320"
          rx="80"
          ry="12"
          fill="#d4820a"
          opacity="0.4"
          filter="url(#mdl-wave-blur)"
          className="mdl-wave-glow"
        />
      </svg>

      {/* Content layer */}
      <Container className="relative z-10">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            <span className="text-white">Scale with confidence.</span>{" "}
            <span className="text-slate-400">
              Handle every lead, campaign, and workflow with consistent
              speed and reliability — even during peak growth periods.
            </span>
          </h2>
        </div>

        <div className="mt-24 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                <span className="bg-gradient-to-r from-amber-300 via-brand-400 to-violet-400 bg-clip-text text-transparent">
                  {s.value}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-400 sm:text-base">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
