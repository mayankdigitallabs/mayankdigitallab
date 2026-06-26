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
    <section className="pb-section" style={{ position: "relative", overflow: "hidden", minHeight: 640 }}>
      <style
        dangerouslySetInnerHTML={{
          __html: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');.pb-left{padding:36px 20px;}.pb-grid-right{grid-template-columns:1fr;}@media(min-width:1024px){.pb-left{padding:72px 56px 72px 64px;}.pb-grid-right{grid-template-columns:1fr 1px 400px;}}`,
        }}
      />
      <Image
        src={image}
        alt={imageAlt}
        fill
        className="object-cover"
        priority={priority}
        quality={85}
      />
      <div style={{ position: "absolute", inset: 0, background: "rgba(8,8,8,0.62)" }} />

      {/* Full-bleed grid - no max-width container */}
      <div
        className={`pb-grid-inner${right ? " pb-grid-right" : ""}`}
        style={{
          position: "relative",
          zIndex: 1,
          minHeight: 640,
          display: "grid",
          gridTemplateColumns: right ? undefined : "1fr",
          alignItems: "center",
        }}
      >
        {/* ── Left ── */}
        <div className="pb-left">
          {label && (
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
              <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d4820a" }}>
                {label}
              </span>
              <div style={{ height: 1, width: 44, background: "#d4820a" }} />
            </div>
          )}
          <h1 style={{
            fontFamily: "'Inter',sans-serif",
            fontSize: "clamp(3rem,8vw,7.5rem)",
            fontWeight: 500,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            color: "#F5F1E8",
            margin: 0,
          }}>
            {heading}
          </h1>
          {subtitle && (
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, lineHeight: 1.72, color: "rgba(255,255,255,0.55)", maxWidth: 500, marginTop: 28 }}>
              {subtitle}
            </p>
          )}
          {cta && <div style={{ marginTop: 32 }}>{cta}</div>}
        </div>

        {/* ── Vertical divider ── */}
        {right && (
          <div
            className="hidden lg:block"
            style={{ height: "60%", width: 1, background: "rgba(255,255,255,0.18)", alignSelf: "center" }}
          />
        )}

        {/* ── Right ── */}
        {right && (
          <div className="hidden lg:block" style={{ padding: "72px 64px 72px 56px" }}>
            {right}
          </div>
        )}
      </div>
    </section>
  );
}

/* ── Contact details right panel ── */
export function BannerContactRight() {
  const items = [
    { icon: <Phone size={15} />, label: "CALL US", value: "+91 8882663340", href: "tel:+918882663340" },
    { icon: <Mail size={15} />, label: "EMAIL", value: "hello@mayankdigitallabs.in", href: "mailto:hello@mayankdigitallabs.in" },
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
