import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mayank Digital Labs - Website Development, SEO & AI Automation Agency in Gurugram, India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0e1325",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          padding: "60px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Blue glow top-left */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            left: "-100px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "rgba(56,93,247,0.25)",
            filter: "blur(80px)",
          }}
        />
        {/* Amber glow bottom-right */}
        <div
          style={{
            position: "absolute",
            bottom: "-100px",
            right: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "rgba(251,191,36,0.15)",
            filter: "blur(80px)",
          }}
        />

        {/* Pill badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "rgba(56,93,247,0.15)",
            border: "1.5px solid rgba(56,93,247,0.45)",
            borderRadius: "100px",
            padding: "8px 22px",
            marginBottom: "30px",
          }}
        >
          <span
            style={{ color: "#90afff", fontSize: "14px", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}
          >
            Digital Marketing Agency · India
          </span>
        </div>

        {/* Brand name */}
        <div
          style={{ color: "#ffffff", fontSize: "72px", fontWeight: 800, letterSpacing: "-1.5px", marginBottom: "18px", textAlign: "center" }}
        >
          Mayank Digital Labs
        </div>

        {/* Tagline */}
        <div
          style={{ color: "#94a3b8", fontSize: "26px", textAlign: "center", maxWidth: "760px", lineHeight: 1.5 }}
        >
          Website Development · SEO · Google Ads · AI Automation
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: "56px", marginTop: "52px" }}>
          {[
            ["40+", "Happy Clients"],
            ["150+", "Projects Delivered"],
            ["4.9 / 5", "Client Rating"],
          ].map(([num, label]) => (
            <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ color: "#5e82ff", fontSize: "34px", fontWeight: 700 }}>{num}</span>
              <span style={{ color: "#64748b", fontSize: "14px", marginTop: "6px" }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Domain */}
        <div style={{ color: "#334155", fontSize: "18px", marginTop: "48px", letterSpacing: "0.04em" }}>
          mayankdigitallabs.in
        </div>
      </div>
    ),
    { ...size }
  );
}
