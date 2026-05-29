"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles, Star } from "lucide-react";
import { bannerSlides } from "@/data/home";
import { cn } from "@/lib/utils";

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
    <section className="relative overflow-hidden min-h-[640px] lg:min-h-[720px]">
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
      <div className="absolute inset-0" style={{ background: "rgba(8,8,8,0.68)" }} />

      {/* Content wrapper */}
      <div className="relative z-10 flex min-h-[640px] lg:min-h-[720px] flex-col justify-between px-6 pb-10 pt-16 sm:px-12 lg:px-16 xl:px-20">

        {/* Slides */}
        <div className="relative flex-1">
          {bannerSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={cn(
                "absolute inset-0 transition-all duration-500",
                current === index
                  ? "opacity-100 translate-y-0"
                  : "pointer-events-none opacity-0 translate-y-3"
              )}
            >
              {slide.isHero ? (
                /* ── Hero slide ── */
                <div className="max-w-3xl pt-2">
                  <div className="mb-6 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
                      <Sparkles className="h-3.5 w-3.5" />
                      Digital Growth Partner
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-200">
                      <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                      <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                      <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                      <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                      <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                      <span className="ml-1">4.9/5 · 40+ clients (direct feedback)</span>
                    </div>
                  </div>

                  <h1 className="font-heading text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                    Digital Marketing Agency in India: Websites, SEO &{" "}
                    <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-amber-300 bg-clip-text text-transparent">
                      AI Automation
                    </span>
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                    We help businesses across India (with a strong NCR focus: Delhi, Gurugram, Noida, Faridabad) scale with website development, SEO, Instagram & LinkedIn marketing, Google & Meta ads, and lifecycle email campaigns.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href="/contact#lead-form"
                      className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/40"
                    >
                      Book Free Strategy Call
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href="#portfolio-teaser"
                      className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
                    >
                      View Our Work
                    </Link>
                  </div>

                  <ul className="mt-6 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                    {[
                      "Conversion-led website architecture",
                      "Performance-focused paid media",
                      "Transparent weekly updates",
                      "Specialized for startups and SMEs",
                    ].map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 text-xs text-slate-400">
                    Plans from{" "}
                    <span className="font-semibold text-amber-300">₹6,999/month</span>
                    {" "}·{" "}
                    <Link href="/pricing" className="underline underline-offset-2 transition hover:text-white">
                      See full pricing →
                    </Link>
                  </p>
                </div>
              ) : (
                /* ── Service slide ── */
                <div className="max-w-2xl pt-8 sm:pt-16">
                  {slide.label && (
                    <div className="mb-5 flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-300">
                        {slide.label}
                      </span>
                      <div className="h-px w-10 bg-brand-400 opacity-60" />
                    </div>
                  )}

                  <h2 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                    {slide.title}
                  </h2>

                  <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-xl">
                    {slide.subtitle}
                  </p>

                  <Link
                    href={slide.href}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand-300/40 bg-brand-400/10 px-6 py-3 text-sm font-semibold text-brand-200 backdrop-blur transition hover:border-brand-300/70 hover:bg-brand-400/20 hover:text-white"
                  >
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Dots + counter */}
        <div className="flex items-center gap-3 pt-4">
          {bannerSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrent(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                current === index
                  ? "w-8 bg-brand-400"
                  : "w-2 bg-white/35 hover:bg-white/60"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
          <span className="ml-2 font-mono text-xs text-white/35">
            {String(current + 1).padStart(2, "0")} / {String(bannerSlides.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
