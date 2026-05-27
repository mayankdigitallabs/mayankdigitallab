import Image from "next/image";
import { Phone, Mail, MessageCircle } from "lucide-react";

interface PageBannerProps {
  image: string;
  imageAlt: string;
  label?: string;
  heading: React.ReactNode;
  subtitle?: string;
  cta?: React.ReactNode;
  right?: React.ReactNode;
  priority?: boolean;
}

export function PageBanner({
  image,
  imageAlt,
  label,
  heading,
  subtitle,
  cta,
  right,
  priority = true,
}: PageBannerProps) {
  return (
    <section className="relative min-h-[460px] overflow-hidden">
      <style
        dangerouslySetInnerHTML={{
          __html: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');`,
        }}
      />
      <Image
        src={image}
        alt={imageAlt}
        fill
        className="object-cover"
        priority={priority}
        quality={80}
      />
      <div className="absolute inset-0 bg-black/65" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-24 lg:py-28">
        <div className={right ? "grid items-center gap-10 lg:grid-cols-[1fr_1px_360px]" : ""}>

          {/* ── Left ── */}
          <div>
            {label && (
              <div className="mb-5 flex items-center gap-3">
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d4820a" }}>
                  {label}
                </span>
                <div style={{ height: 1, width: 36, background: "#d4820a" }} />
              </div>
            )}
            <h1 style={{ fontFamily: "'Inter',sans-serif", fontSize: "clamp(2.5rem,5vw,4.4rem)", fontWeight: 900, lineHeight: 1.02, letterSpacing: "-0.025em", color: "#ffffff", margin: 0 }}>
              {heading}
            </h1>
            {subtitle && (
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.62)", maxWidth: 460, marginTop: 18 }}>
                {subtitle}
              </p>
            )}
            {cta && <div className="mt-8">{cta}</div>}
          </div>

          {/* ── Divider ── */}
          {right && (
            <div
              className="hidden lg:block"
              style={{ height: 200, width: 1, background: "rgba(255,255,255,0.16)", justifySelf: "center" }}
            />
          )}

          {/* ── Right ── */}
          {right && (
            <div className="hidden lg:block">{right}</div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── Contact details right panel ── */
export function BannerContactRight() {
  const items = [
    { icon: <Phone size={15} />, label: "CALL US", value: "+91 8882663340", href: "tel:+918882663340" },
    { icon: <Mail size={15} />, label: "EMAIL", value: "mayankdigitallab@gmail.com", href: "mailto:mayankdigitallab@gmail.com" },
    { icon: <MessageCircle size={15} />, label: "WHATSAPP", value: "+91 8882663340", href: "https://wa.me/918882663340" },
  ];
  return (
    <div>
      {items.map((item, i) => (
        <div key={item.label}>
          {i > 0 && (
            <div style={{ height: 1, background: "rgba(255,255,255,0.12)", margin: "18px 0" }} />
          )}
          <a href={item.href} style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.22)", color: "#d4820a", flexShrink: 0 }}>
              {item.icon}
            </div>
            <div>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.42)", margin: 0 }}>
                {item.label}
              </p>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, fontWeight: 700, color: "#ffffff", margin: "4px 0 0" }}>
                {item.value}
              </p>
            </div>
          </a>
        </div>
      ))}
    </div>
  );
}

/* ── Stats grid right panel ── */
export function BannerStatsRight({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-7">
      {stats.map((s) => (
        <div key={s.label}>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: "clamp(1.8rem,2.5vw,2.4rem)", fontWeight: 800, color: "#d4820a", lineHeight: 1 }}>
            {s.value}
          </div>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.50)", marginTop: 5, lineHeight: 1.4 }}>
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}
