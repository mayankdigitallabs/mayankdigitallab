"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";

/**
 * Scale With Confidence
 * ─────────────────────
 * Canvas-drawn flowing ribbon exactly like Stripe's crossing-wave section.
 * Two ribbon bands (amber + violet) drawn as ~80 thin bezier lines each,
 * crossing in the centre with a bright white highlight. Animated via
 * requestAnimationFrame — smooth, GPU-composited, no SVG issues.
 */

const stats = [
  { value: "150+", label: "Projects delivered worldwide" },
  { value: "40+",  label: "Happy clients across 12 countries" },
  { value: "4.9★", label: "Average client rating" },
];

function RibbonCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let t = 0; // time counter

    function resize() {
      if (!canvas) return;
      canvas.width  = canvas.offsetWidth  * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx!.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!canvas || !ctx) return;
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      t += 0.003; // slow drift

      const LINES = 80;       // lines per ribbon
      const SPREAD = 80;      // half-thickness of each ribbon (px)
      const sway = Math.sin(t) * 12; // gentle vertical sway

      // ── Ribbon A: bottom-left → top-right (amber → pink) ──────────────
      for (let i = 0; i < LINES; i++) {
        const frac = i / (LINES - 1);           // 0 → 1 across ribbon
        const off  = (frac - 0.5) * SPREAD * 2; // -SPREAD → +SPREAD
        const fade = 1 - Math.abs(frac - 0.5) * 1.8; // edge fade

        // Control points for the S-curve
        const y0  = H * 0.85 + off * 0.3 + sway;
        const cy1 = H * 0.60 + off * 0.5 + sway * 0.5;
        const cx1 = W * 0.28;
        const cx2 = W * 0.72;
        const cy2 = H * 0.40 + off * 0.5 - sway * 0.5;
        const y1  = H * 0.15 + off * 0.3 - sway;

        // Gradient along the path (amber on left → white at center → pink on right)
        const grad = ctx.createLinearGradient(0, y0, W, y1);
        grad.addColorStop(0,    `rgba(245,158,11,0)`);
        grad.addColorStop(0.1,  `rgba(245,158,11,${0.8 * fade})`);
        grad.addColorStop(0.42, `rgba(251,191,36,${0.95 * fade})`);
        grad.addColorStop(0.5,  `rgba(255,255,255,${1.0 * fade})`);
        grad.addColorStop(0.58, `rgba(244,114,182,${0.95 * fade})`);
        grad.addColorStop(0.9,  `rgba(168,85,247,${0.6 * fade})`);
        grad.addColorStop(1,    `rgba(168,85,247,0)`);

        ctx.beginPath();
        ctx.moveTo(0, y0);
        ctx.bezierCurveTo(cx1, cy1, cx2, cy2, W, y1);
        ctx.strokeStyle = grad;
        ctx.lineWidth   = 1;
        ctx.stroke();
      }

      // ── Ribbon B: top-left → bottom-right (violet → amber) ─────────────
      for (let i = 0; i < LINES; i++) {
        const frac = i / (LINES - 1);
        const off  = (frac - 0.5) * SPREAD * 2;
        const fade = 1 - Math.abs(frac - 0.5) * 1.8;

        const y0  = H * 0.15 + off * 0.3 - sway;
        const cy1 = H * 0.40 + off * 0.5 - sway * 0.5;
        const cx1 = W * 0.28;
        const cx2 = W * 0.72;
        const cy2 = H * 0.60 + off * 0.5 + sway * 0.5;
        const y1  = H * 0.85 + off * 0.3 + sway;

        const grad = ctx.createLinearGradient(0, y0, W, y1);
        grad.addColorStop(0,    `rgba(139,92,246,0)`);
        grad.addColorStop(0.1,  `rgba(139,92,246,${0.7 * fade})`);
        grad.addColorStop(0.42, `rgba(192,132,252,${0.9 * fade})`);
        grad.addColorStop(0.5,  `rgba(255,255,255,${1.0 * fade})`);
        grad.addColorStop(0.58, `rgba(251,191,36,${0.9 * fade})`);
        grad.addColorStop(0.9,  `rgba(212,130,10,${0.55 * fade})`);
        grad.addColorStop(1,    `rgba(212,130,10,0)`);

        ctx.beginPath();
        ctx.moveTo(0, y0);
        ctx.bezierCurveTo(cx1, cy1, cx2, cy2, W, y1);
        ctx.strokeStyle = grad;
        ctx.lineWidth   = 1;
        ctx.stroke();
      }

      // ── Bright crossing core glow ────────────────────────────────────
      const mx = W / 2;
      const my = H / 2 + sway * 0.3;
      const glowPulse = 1 + Math.sin(t * 2) * 0.08;
      const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 120 * glowPulse);
      glow.addColorStop(0,   "rgba(255,255,255,0.95)");
      glow.addColorStop(0.2, "rgba(253,230,138,0.7)");
      glow.addColorStop(0.5, "rgba(244,114,182,0.3)");
      glow.addColorStop(1,   "rgba(168,85,247,0)");
      ctx.beginPath();
      ctx.ellipse(mx, my, 130 * glowPulse, 18, 0, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}

export function ScaleWithConfidence() {
  return (
    <section className="relative overflow-hidden bg-[#070418] py-20 text-white sm:py-28">
      {/* Canvas ribbon animation */}
      <RibbonCanvas />

      {/* Backdrop glows */}
      <div className="pointer-events-none absolute -left-16 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-violet-500/15 blur-3xl" />

      {/* Content */}
      <Container className="relative z-10">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
            <span className="text-white">Scale with confidence.</span>{" "}
            <span className="text-slate-400">
              Handle every lead, campaign, and workflow with consistent
              speed and reliability, even during peak growth periods.
            </span>
          </h2>
        </div>

        <div className="mt-48 grid gap-8 sm:mt-56 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                <span className="bg-gradient-to-r from-amber-300 via-pink-300 to-violet-400 bg-clip-text text-transparent">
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
