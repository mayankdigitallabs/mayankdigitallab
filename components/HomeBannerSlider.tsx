"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  DollarSign,
  LayoutTemplate,
  MessageCircle,
  Palette,
  Phone,
  Star,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { bannerSlides, type BannerSlideRight } from "@/data/home";
import { cn } from "@/lib/utils";

/* ── resolve icon name → Lucide component ── */
function SlideIcon({ name, size = 15 }: { name: string; size?: number }) {
  const props = { size, strokeWidth: 1.6 };
  switch (name) {
    case "star":     return <Star {...props} />;
    case "phone":    return <Phone {...props} />;
    case "calendar": return <CalendarDays {...props} />;
    case "dollar":   return <DollarSign {...props} />;
    case "target":   return <Target {...props} />;
    case "arrow":    return <ArrowRight {...props} />;
    case "zap":      return <Zap {...props} />;
    case "message":  return <MessageCircle {...props} />;
    case "trending": return <TrendingUp {...props} />;
    case "bar":      return <BarChart3 {...props} />;
    case "palette":  return <Palette {...props} />;
    case "layout":   return <LayoutTemplate {...props} />;
    default:         return <ArrowRight {...props} />;
  }
}

/* ── right panel (3 rows with dividers) ── */
function SlideRightPanel({ items }: { items: BannerSlideRight[] }) {
  return (
    <div>
      {items.map((item, i) => (
        <div key={item.label}>
          {i > 0 && (
            <div style={{ height: 1, background: "rgba(255,255,255,0.12)", margin: "18px 0" }} />
          )}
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
              <p style={{
                fontFamily: "'Inter',sans-serif", fontSize: 10, fontWeight: 600,
                letterSpacing: "0.18em", textTransform: "uppercase",
                color: "rgba(255,255,255,0.42)", margin: 0,
              }}>
                {item.label}
              </p>
              {item.href ? (
                <Link href={item.href} style={{
                  fontFamily: "'Inter',sans-serif", fontSize: 14, fontWeight: 700,
                  color: "#ffffff", margin: "4px 0 0", display: "block", textDecoration: "none",
                }}>
                  {item.value}
                </Link>
              ) : (
                <p style={{
                  fontFamily: "'Inter',sans-serif", fontSize: 14, fontWeight: 700,
                  color: "#ffffff", margin: "4px 0 0",
                }}>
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

/* ══════════════════════════════════════════════════════════════════
   HomeBannerSlider — PageBanner-style full-bleed slider
   ══════════════════════════════════════════════════════════════════ */
export function HomeBannerSlider() {
  const [current, setCurrent] = useState(0);

  const advance = useCallback(() => {
    setCurrent((prev) => (prev + 1) % bannerSlides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(advance, 5000);
    return () => clearInterval(timer);
  }, [advance]);

  return (
    <section style={{ position: "relative", overflow: "hidden", minHeight: 640 }}>
      {/* Google Fonts — Inter */}
      <style dangerouslySetInnerHTML={{
        __html: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');`,
      }} />

      {/* Background images — crossfade */}
      {bannerSlides.map((slide, index) => (
        <Image
          key={slide.id}
          src={slide.image}
          alt={slide.imageAlt}
          fill
          className={cn(
            "object-cover transition-opacity duration-700",
            current === index ? "opacity-100" : "opacity-0"
          )}
          priority={index === 0}
          fetchPriority={index === 0 ? "high" : "low"}
          loading={index === 0 ? "eager" : "lazy"}
          quality={80}
          sizes="100vw"
        />
      ))}

      {/* Dark overlay */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(8,8,8,0.65)" }} />

      {/* Full-bleed grid */}
      <div style={{
        position: "relative", zIndex: 1, minHeight: 640,
        display: "grid",
        alignItems: "center",
      }} className="grid-cols-1 lg:grid-cols-[1fr_1px_400px] grid">

        {/* ── Left panel ── */}
        <div style={{
          padding: "72px 56px 72px 64px",
          display: "flex", flexDirection: "column", justifyContent: "space-between",
          minHeight: 640,
        }}
          className="px-6 sm:px-14 lg:!px-0"
          // override padding on mobile via className; keep inline on desktop
        >
          {/* Slide content area — absolute transitions */}
          <div style={{ position: "relative", flex: 1 }}>
            {bannerSlides.map((slide, index) => (
              <div
                key={slide.id}
                style={{
                  position: "absolute", inset: 0,
                  opacity: current === index ? 1 : 0,
                  transform: `translateY(${current === index ? 0 : 8}px)`,
                  transition: "opacity 0.5s, transform 0.5s",
                  pointerEvents: current === index ? "auto" : "none",
                  paddingTop: 8,
                }}
              >
                {/* Label */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
                  <span style={{
                    fontFamily: "'Inter',sans-serif", fontSize: 11, fontWeight: 600,
                    letterSpacing: "0.22em", textTransform: "uppercase", color: "#d4820a",
                  }}>
                    {slide.label}
                  </span>
                  <div style={{ height: 1, width: 44, background: "#d4820a" }} />
                </div>

                {/* Heading — last line orange */}
                <h1 style={{
                  fontFamily: "'Inter',sans-serif",
                  fontSize: "clamp(2.8rem,7vw,7rem)",
                  fontWeight: 500,
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                  color: "#F5F1E8",
                  margin: 0,
                }}>
                  {slide.titleLines.map((line, li) => (
                    <span
                      key={li}
                      style={{
                        display: "block",
                        color: li === slide.titleLines.length - 1 ? "#d4820a" : "#F5F1E8",
                      }}
                    >
                      {line}
                    </span>
                  ))}
                </h1>

                {/* Subtitle */}
                <p style={{
                  fontFamily: "'Inter',sans-serif",
                  fontSize: 15, lineHeight: 1.72,
                  color: "rgba(255,255,255,0.55)",
                  maxWidth: 520, marginTop: 28,
                }}>
                  {slide.subtitle}
                </p>

                {/* Hero CTAs */}
                {slide.isHero && (
                  <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
                    <Link
                      href="/contact#lead-form"
                      style={{
                        fontFamily: "'Inter',sans-serif",
                        display: "inline-flex", alignItems: "center", gap: 8,
                        background: "#d4820a", color: "#fff",
                        padding: "14px 28px", borderRadius: 9999,
                        fontSize: 14, fontWeight: 700, textDecoration: "none",
                        transition: "background 0.2s",
                      }}
                    >
                      Book Free Strategy Call <ArrowRight size={16} />
                    </Link>
                    <Link
                      href="#portfolio-teaser"
                      style={{
                        fontFamily: "'Inter',sans-serif",
                        display: "inline-flex", alignItems: "center",
                        border: "1px solid rgba(255,255,255,0.25)",
                        background: "rgba(255,255,255,0.05)",
                        color: "#fff",
                        padding: "14px 28px", borderRadius: 9999,
                        fontSize: 14, fontWeight: 600, textDecoration: "none",
                        backdropFilter: "blur(4px)",
                      }}
                    >
                      View Our Work
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Dot navigation */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 40 }}>
            {bannerSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrent(index)}
                style={{
                  height: 8,
                  width: current === index ? 32 : 8,
                  borderRadius: 9999,
                  background: current === index ? "#d4820a" : "rgba(255,255,255,0.30)",
                  border: "none", cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
            <span style={{
              fontFamily: "'Inter',sans-serif", fontSize: 11, fontWeight: 500,
              color: "rgba(255,255,255,0.30)", marginLeft: 8, letterSpacing: "0.05em",
            }}>
              {String(current + 1).padStart(2, "0")} / {String(bannerSlides.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* ── Vertical divider ── */}
        <div
          className="hidden lg:block"
          style={{ height: "62%", width: 1, background: "rgba(255,255,255,0.18)", alignSelf: "center" }}
        />

        {/* ── Right panel ── */}
        <div
          className="hidden lg:block"
          style={{ padding: "72px 64px 72px 56px", position: "relative", minHeight: 200 }}
        >
          {bannerSlides.map((slide, index) => (
            <div
              key={slide.id}
              style={{
                position: "absolute", inset: 0,
                padding: "72px 64px 72px 56px",
                opacity: current === index ? 1 : 0,
                transform: `translateY(${current === index ? 0 : 6}px)`,
                transition: "opacity 0.5s, transform 0.5s",
                pointerEvents: current === index ? "auto" : "none",
                display: "flex", alignItems: "center",
              }}
            >
              <SlideRightPanel items={slide.right} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
