import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  turbopack: {
    root: process.cwd()
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()"
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // AdSense (googlesyndication/doubleclick/adtrafficquality) and Razorpay checkout must be allowed or the browser blocks them
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' *.googletagmanager.com *.google-analytics.com *.amplitude.com *.vercel-insights.com *.vercel-scripts.com *.googlesyndication.com *.doubleclick.net *.googleadservices.com *.google.com *.gstatic.com *.adtrafficquality.google checkout.razorpay.com",
              "style-src 'self' 'unsafe-inline' fonts.googleapis.com",
              "font-src 'self' fonts.gstatic.com",
              "img-src 'self' data: blob: *.pexels.com *.unsplash.com *.google.com *.google.co.in *.gstatic.com *.mayankdigitallabs.in *.cdninstagram.com *.fbcdn.net *.googlesyndication.com *.doubleclick.net *.googleadservices.com *.adtrafficquality.google *.razorpay.com",
              "connect-src 'self' *.google-analytics.com *.amplitude.com *.mixpanel.com *.vercel-insights.com wa.me *.googlesyndication.com *.doubleclick.net *.google.com *.adtrafficquality.google *.razorpay.com",
              "media-src 'self'",
              "frame-src https://maps.google.com https://www.google.com *.googlesyndication.com *.doubleclick.net *.google.com *.adtrafficquality.google *.razorpay.com",
              "object-src 'none'"
            ].join("; ")
          }
        ]
      },
      {
        source: "/(.*)\\.(:ico|png|svg|webp|avif|woff2|js|css)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable"
          }
        ]
      }
    ];
  },
  async redirects() {
    return [
      // Unpublished duplicates of the Claude vs ChatGPT vs Gemini comparison: send any old links to the live post
      { source: "/blog/chatgpt-vs-claude-vs-gemini-comparison-2026", destination: "/blog/claude-vs-chatgpt-vs-gemini-2026", permanent: true },
      { source: "/blog/claude-vs-chatgpt-vs-gemini-comparison-2026", destination: "/blog/claude-vs-chatgpt-vs-gemini-2026", permanent: true },
      // Redirect double-www typo → canonical
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.www.mayankdigitallabs.in" }],
        destination: "https://www.mayankdigitallabs.in/:path*",
        permanent: true
      },
      // Redirect Vercel preview URL → canonical domain (prevents duplicate content)
      {
        source: "/:path*",
        has: [{ type: "host", value: "mayankdigitallab.vercel.app" }],
        destination: "https://www.mayankdigitallabs.in/:path*",
        permanent: true
      },
      // Redirect non-www → www
      {
        source: "/:path*",
        has: [{ type: "host", value: "mayankdigitallabs.in" }],
        destination: "https://www.mayankdigitallabs.in/:path*",
        permanent: true
      },
      // Root-level slug (missing /blog/ prefix) → canonical blog post (fixes GSC 404)
      {
        source: "/ai-automation-services-for-small-business-2026",
        destination: "/blog/ai-automation-services-for-small-business-2026",
        permanent: true
      },
      // Slug alias: missing -vs- before gemini → canonical merged post directly (avoid double-hop)
      {
        source: "/blog/claude-vs-chatgpt-gemini-comparison-2026",
        destination: "/blog/claude-vs-chatgpt-vs-gemini-2026",
        permanent: true
      },
      // Merged into claude-vs-chatgpt-vs-gemini-2026 (3 duplicate AI-comparison posts consolidated)
      {
        source: "/blog/claude-vs-chatgpt-vs-gemini-comparison-2026",
        destination: "/blog/claude-vs-chatgpt-vs-gemini-2026",
        permanent: true
      },
      {
        source: "/blog/chatgpt-vs-claude-vs-gemini-comparison-2026",
        destination: "/blog/claude-vs-chatgpt-vs-gemini-2026",
        permanent: true
      },
      // Removed off-ICP blogs → blog index
      {
        source: "/blog/ai-neet-jee-preparation-top-rankers-2026",
        destination: "/blog",
        permanent: true
      },
      {
        source: "/blog/ai-tax-evasion-detection-india-2026",
        destination: "/blog",
        permanent: true
      },
      // Off-topic blog (healthcare niche on digital marketing site) → blog index
      {
        source: "/blog/ai-nurse-assistant-documentation-2026",
        destination: "/blog",
        permanent: true
      },
      // Off-ICP blogs (healthcare / agriculture / surveillance) — 0 traffic → blog index
      { source: "/blog/ai-precision-farming-drones-pesticides-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-blood-bank-management-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-infection-control-hospital-acquired-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-triage-system-emergency-medicine-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-mental-health-voice-depression-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-robotic-surgery-guide-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-icu-monitoring-critical-patients-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-pathology-blood-report-analysis-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-heart-attack-prediction-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-sleep-analysis-wearables-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-agriculture-india-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-cancer-detection-radiology-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-behavioral-fingerprinting-2026", destination: "/blog", permanent: true },
      // Gurugram template slugs that duplicate dedicated landing pages
      { source: "/digital-marketing-gurugram", destination: "/digital-marketing-agency-gurugram", permanent: true },
      { source: "/google-ads-gurugram", destination: "/google-ads-agency-gurugram", permanent: true }
    ];
  },
  images: {
    qualities: [60, 72, 75, 90],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**"
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/**"
      },
      {
        protocol: "https",
        hostname: "**.cdninstagram.com",
        pathname: "/**"
      },
      {
        protocol: "https",
        hostname: "**.fbcdn.net",
        pathname: "/**"
      }
    ]
  }
};

export default nextConfig;
