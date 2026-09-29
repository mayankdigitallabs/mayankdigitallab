"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight, BarChart3, CalendarDays, DollarSign,
  LayoutTemplate, MessageCircle, Palette, Phone,
  Star, Target, TrendingUp, Zap,
} from "lucide-react";
import { bannerSlides, type BannerSlideRight } from "@/data/home";
import { cn } from "@/lib/utils";

function SlideIcon({ name, size = 15 }: { name: string; size?: number }) {
  const p = { size, strokeWidth: 1.6 };
  switch (name) {
    case "star":     return <Star {...p} />;
    case "phone":    return <Phone {...p} />;
    case "calendar": return <CalendarDays {...p} />;
    case "dollar":   return <DollarSign {...p} />;
    case "target":   return <Target {...p} />;
    case "arrow":    return <ArrowRight {...p} />;
    case "zap":      return <Zap {...p} />;
    case "message":  return <MessageCircle {...p} />;
    case "trending": return <TrendingUp {...p} />;
    case "bar":      return <BarChart3 {...p} />;
    case "palette":  return <Palette {...p} />;
    case "layout":   return <LayoutTemplate {...p} />;
    default:         return <ArrowRight {...p} />;
  }
}

function RightPanel({ items }: { items: BannerSlideRight[] }) {
  return (
    <div>
      {items.map((item, i) => (
        <div key={item.label}>
          {i > 0 && <div style={{ height: 1, background: "rgba(255,255,255,0.12)", margin: "18px 0" }} />}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              width: 38, height: 38, borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.22)",
              color: "#d4820a", flexShrink: 0,
            }}>
              <SlideIcon name={item.icon} />
            </div>
            <div>
              <p style={{ fontFamily: "Inter,sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.42)", margin: 0 }}>
                {item.label}
              </p>
              {item.href ? (
                <Link href={item.href} style={{ fontFamily: "Inter,sans-serif", fontSize: 14, fontWeight: 700, color: "#fff", display: "block", marginTop: 4, textDecoration: "none" }}>
                  {item.value}
                </Link>
              ) : (
                <p style={{ fontFamily: "Inter,sans-serif", fontSize: 14, fontWeight: 700, color: "#fff", margin: "4px 0 0" }}>
                  {item.value}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HomeBannerSlider() {
  const [current, setCurrent] = useState(0);

  const advance = useCallback(() => {
    setCurrent((p) => (p + 1) % bannerSlides.length);
  }, []);

  useEffect(() => {
    const t = setInterval(advance, 5000);
    return () => clearInterval(t);
  }, [advance]);

  return (
    <section className="relative overflow-hidden" style={{ minHeight: 700 }}>
      {/* Inter font */}
      <style dangerouslySetInnerHTML={{ __html: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');` }} />

      {/* Background images - crossfade */}
      {bannerSlides.map((slide, i) => (
        <Image
          key={slide.id} src={slide.image} alt={slide.imageAlt}
          fill className={cn("object-cover transition-opacity duration-700", i === current ? "opacity-100" : "opacity-0")}
          priority={i === 0} fetchPriority={i === 0 ? "high" : "low"}
          loading={i === 0 ? "eager" : "lazy"} quality={80} sizes="100vw"
        />
      ))}
      <div style={{ position: "absolute", inset: 0, background: "rgba(8,8,8,0.65)" }} />

      {/* ── Grid wrapper ── */}
      <div
        className="relative z-10 grid grid-cols-1 items-center lg:grid-cols-[1fr_1px_400px]"
        style={{ minHeight: 700 }}
      >
        {/* ── LEFT ── */}
        <div className="flex flex-col justify-between" style={{ minHeight: 700, paddingTop: 72, paddingBottom: 56, paddingLeft: 64, paddingRight: 32 }}>

          {/* Slides area - explicit height so absolute children are visible */}
          <div className="relative flex-1" style={{ minHeight: 480 }}>
            {bannerSlides.map((slide, i) => (
              <div
                key={slide.id}
                style={{
                  position: "absolute", inset: 0,
                  opacity: i === current ? 1 : 0,
                  transform: `translateY(${i === current ? 0 : 8}px)`,
                  transition: "opacity 0.5s, transform 0.5s",
                  pointerEvents: i === current ? "auto" : "none",
                }}
              >
                {/* Label */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
                  <span style={{ fontFamily: "Inter,sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d4820a" }}>
                    {slide.label}
                  </span>
                  <div style={{ height: 1, width: 44, background: "#d4820a" }} />
                </div>

                {/* Heading - last line orange; only first slide uses h1 for SEO */}
                {i === 0 ? (
                  <h1 style={{ fontFamily: "Inter,sans-serif", fontSize: "clamp(2.6rem,6.5vw,6.8rem)", fontWeight: 500, lineHeight: 0.95, letterSpacing: "-0.03em", color: "#F5F1E8", margin: 0 }}>
                    {slide.titleLines.map((line, li) => (
                      <span key={li} style={{ display: "block", color: li === slide.titleLines.length - 1 ? "#d4820a" : "#F5F1E8" }}>
                        {line}
                      </span>
                    ))}
                  </h1>
                ) : (
                  <p style={{ fontFamily: "Inter,sans-serif", fontSize: "clamp(2.6rem,6.5vw,6.8rem)", fontWeight: 500, lineHeight: 0.95, letterSpacing: "-0.03em", color: "#F5F1E8", margin: 0 }}>
                    {slide.titleLines.map((line, li) => (
                      <span key={li} style={{ display: "block", color: li === slide.titleLines.length - 1 ? "#d4820a" : "#F5F1E8" }}>
                        {line}
                      </span>
                    ))}
                  </p>
                )}

                {/* Subtitle */}
                <p style={{ fontFamily: "Inter,sans-serif", fontSize: 15, lineHeight: 1.72, color: "rgba(255,255,255,0.55)", maxWidth: 500, marginTop: 28 }}>
                  {slide.subtitle}
                </p>

                {/* Hero CTAs */}
                {slide.isHero && (
                  <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
                    <Link href="/contact#lead-form" style={{ fontFamily: "Inter,sans-serif", display: "inline-flex", alignItems: "center", gap: 8, background: "#d4820a", color: "#fff", padding: "13px 28px", borderRadius: 9999, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
                      Book Free Strategy Call <ArrowRight size={16} />
                    </Link>
                    <Link href="#portfolio-teaser" style={{ fontFamily: "Inter,sans-serif", display: "inline-flex", alignItems: "center", border: "1px solid rgba(255,255,255,0.25)", background: "rgba(255,255,255,0.05)", color: "#fff", padding: "13px 28px", borderRadius: 9999, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
                      View Our Work
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Dot navigation */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 24 }}>
            {bannerSlides.map((slide, i) => (
              <button
                key={slide.id} type="button" onClick={() => setCurrent(i)}
                style={{ minHeight: 24, minWidth: 24, display: "flex", alignItems: "center", justifyContent: "center", background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
                aria-label={`Slide ${i + 1}`}
              >
                <span style={{ height: 8, width: i === current ? 32 : 8, borderRadius: 9999, background: i === current ? "#d4820a" : "rgba(255,255,255,0.30)", transition: "all 0.3s", display: "block" }} />
              </button>
            ))}
            <span style={{ fontFamily: "Inter,sans-serif", fontSize: 11, color: "rgba(255,255,255,0.30)", marginLeft: 8 }}>
              {String(current + 1).padStart(2, "0")} / {String(bannerSlides.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div className="hidden lg:block" style={{ height: "62%", width: 1, background: "rgba(255,255,255,0.18)", alignSelf: "center" }} />

        {/* ── RIGHT ── */}
        <div className="relative hidden lg:block" style={{ minHeight: 700 }}>
          {bannerSlides.map((slide, i) => (
            <div
              key={slide.id}
              style={{
                position: "absolute", inset: 0,
                display: "flex", alignItems: "center",
                padding: "0 56px",
                opacity: i === current ? 1 : 0,
                transform: `translateY(${i === current ? 0 : 6}px)`,
                transition: "opacity 0.5s, transform 0.5s",
                pointerEvents: i === current ? "auto" : "none",
              }}
            >
              <RightPanel items={slide.right} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
