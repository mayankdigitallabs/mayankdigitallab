import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "How to Build an AI-Powered Dealer Intelligence System That Scales Globally | Mayank Digital Lab",
  description: "A complete step-by-step guide to building an AI dealer scoring, WhatsApp automation, and Google Sheets pipeline. Scrape any marketplace worldwide, score dealers 1–10, and automate outreach — for any B2B manufacturer or distributor.",
  keywords: "AI dealer intelligence, B2B sales automation, dealer scoring system, WhatsApp automation, Google Apps Script, IndiaMart scraping, global lead generation, sales pipeline automation",
  authors: [{ name: "Mayank Digital Lab" }],
  alternates: {
    canonical: "https://mayankdigitallab.vercel.app/blog/ai-dealer-intelligence-system"
  },
  openGraph: {
    type: "article",
    title: "How to Build an AI-Powered Dealer Intelligence System That Scales Globally",
    description: "Scrape any marketplace, score dealers with AI, automate WhatsApp outreach, and sync everything to a live dashboard. A full technical guide for B2B manufacturers worldwide.",
    url: "https://mayankdigitallab.vercel.app/blog/ai-dealer-intelligence-system",
    siteName: "Mayank Digital Lab"
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Build an AI-Powered Dealer Intelligence System That Scales Globally",
    description: "Full guide: AI dealer scoring + WhatsApp automation + live dashboard. Any industry. Any country. Unlimited scale."
  },
  other: {
    "article:published_time": "2026-04-06",
    "article:author": "Mayank Digital Lab",
    "article:section": "AI & Automation",
    "article:tag": "dealer intelligence, B2B automation, AI scoring, WhatsApp automation, global lead generation, Google Apps Script"
  }
};

export default function BlogPost({ params }: { params: { slug: string } }) {
  if (params.slug !== "ai-dealer-intelligence-system") {
    notFound();
  }

  return (
  return (
    <div>
      {/* The HTML content goes here, but converted to JSX */}
      <style jsx>{`
        /* Inline styles from the HTML */
        :root {
          --bg: #080a0f;
          --bg2: #111318;
          --bg3: #191c24;
          --border: rgba(255,255,255,0.07);
          --border-accent: rgba(112,184,255,0.3);
          --text: #dde2f0;
          --muted: #7a8099;
          --accent: #70b8ff;
          --accent2: #a78bfa;
          --accent3: #fb923c;
          --accent4: #facc15;
          --green: #4ade80;
          --red: #f87171;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          font-family: 'DM Sans', sans-serif;
          background: var(--bg);
          color: var(--text);
          font-size: 17px;
          line-height: 1.8;
          -webkit-font-smoothing: antialiased;
        }

        /* HEADER */
        .site-header {
          border-bottom: 1px solid var(--border);
          padding: 1rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky; top: 0; z-index: 100;
          background: rgba(8,10,15,0.93);
          backdrop-filter: blur(14px);
        }
        .logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.05rem;
          color: var(--accent);
          text-decoration: none;
        }
        .breadcrumb { font-size: 0.75rem; color: var(--muted); font-family: 'DM Mono', monospace; }
        .breadcrumb a { color: var(--muted); text-decoration: none; }
        .breadcrumb a:hover { color: var(--accent); }

        /* HERO */
        .hero { max-width: 840px; margin: 0 auto; padding: 5rem 2rem 2.5rem; }
        .hero-tag {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'DM Mono', monospace; font-size: 0.7rem;
          letter-spacing: 0.13em; text-transform: uppercase;
          color: var(--accent);
          border: 1px solid var(--border-accent);
          background: rgba(112,184,255,0.05);
          padding: 5px 14px; border-radius: 100px;
          margin-bottom: 2rem;
        }
        .pulse { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); animation: blink 2s infinite; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }

        h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.9rem, 5vw, 3.1rem);
          font-weight: 800; line-height: 1.13;
          letter-spacing: -0.03em; color: #fff;
          margin-bottom: 1.4rem;
        }
        .hl-blue { color: var(--accent); }
        .hl-purple { color: var(--accent2); }
        .hl-orange { color: var(--accent3); }

        .hero-sub {
          font-size: 1.05rem; color: var(--muted);
          max-width: 660px; line-height: 1.75;
          margin-bottom: 2.5rem; font-weight: 300;
        }

        .meta-row {
          display: flex; flex-wrap: wrap; gap: 1.5rem;
          align-items: center;
          font-family: 'DM Mono', monospace; font-size: 0.73rem;
          color: var(--muted);
          padding-bottom: 2.5rem;
          border-bottom: 1px solid var(--border);
        }
        .meta-item { display: flex; align-items: center; gap: 6px; }
        .dot { width: 4px; height: 4px; border-radius: 50%; background: var(--muted); }

        /* SCALE BANNER */
        .scale-banner {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          margin: 2.5rem 0;
        }
        .scale-item {
          background: var(--bg2);
          padding: 1.4rem 1.2rem;
          text-align: center;
        }
        .scale-num {
          font-family: 'Syne', sans-serif;
          font-size: 2rem; font-weight: 800;
          color: var(--accent); line-height: 1;
          margin-bottom: 0.3rem;
        }
        .scale-label { font-size: 0.78rem; color: var(--muted); }

        /* TOC */
        .toc-box {
          background: var(--bg2);
          border: 1px solid var(--border);
          border-left: 3px solid var(--accent);
          border-radius: 10px;
          padding: 1.5rem 1.8rem;
          margin: 2.5rem 0;
        }
        .toc-box h4 {
          font-family: 'DM Mono', monospace; font-size: 0.7rem;
          text-transform: uppercase; letter-spacing: 0.12em;
          color: var(--accent); margin-bottom: 1rem;
        }
        .toc-box ol { padding-left: 1.2rem; display: grid; gap: 0.4rem; }
        .toc-box li { font-size: 0.88rem; color: var(--muted); }
        .toc-box a { color: var(--muted); text-decoration: none; transition: color 0.2s; }
        .toc-box a:hover { color: var(--accent); }

        /* MAIN */
        .content { max-width: 840px; margin: 0 auto; padding: 0 2rem 6rem; }

        h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.35rem, 3vw, 1.8rem);
          font-weight: 700; letter-spacing: -0.025em;
          color: #fff; margin: 3.5rem 0 1rem;
          line-height: 1.2;
        }
        .num {
          font-family: 'DM Mono', monospace;
          font-size: 0.75rem; color: var(--accent);
          vertical-align: middle; margin-right: 0.5rem; font-weight: 400;
        }
        h3 {
          font-family: 'Syne', sans-serif;
          font-size: 1.05rem; font-weight: 600;
          color: #c8d0e8; margin: 2rem 0 0.6rem;
        }
        p { margin-bottom: 1.2rem; }
        a { color: var(--accent); text-decoration: none; }
        a:hover { text-decoration: underline; }
        ul, ol { padding-left: 1.4rem; display: grid; gap: 0.5rem; margin-bottom: 1.2rem; color: var(--muted); font-size: 0.93rem; }

        /* CALLOUTS */
        .callout {
          border-radius: 10px; padding: 1.1rem 1.5rem;
          margin: 1.8rem 0; font-size: 0.9rem;
          display: flex; gap: 12px;
        }
        .callout-icon { font-size: 1rem; flex-shrink: 0; margin-top: 2px; }
        .callout.info { background: rgba(112,184,255,0.07); border: 1px solid rgba(112,184,255,0.18); }
        .callout.tip  { background: rgba(74,222,128,0.06);  border: 1px solid rgba(74,222,128,0.18); }
        .callout.warn { background: rgba(250,204,21,0.06);  border: 1px solid rgba(250,204,21,0.18); }
        .callout.danger { background: rgba(248,113,113,0.06); border: 1px solid rgba(248,113,113,0.18); }
        .callout .ct { font-weight: 500; margin-bottom: 0.25rem; color: #fff; font-size: 0.92rem; }
        .callout p { margin: 0; color: var(--muted); }

        /* CODE */
        pre {
          background: var(--bg3); border: 1px solid var(--border);
          border-radius: 10px; padding: 1.4rem 1.6rem;
          overflow-x: auto; margin: 1.5rem 0; position: relative;
        }
        pre .lang {
          position: absolute; top: 10px; right: 14px;
          font-family: 'DM Mono', monospace; font-size: 0.63rem;
          text-transform: uppercase; letter-spacing: 0.1em; color: var(--muted);
        }
        code {
          font-family: 'DM Mono', monospace; font-size: 0.81rem;
          line-height: 1.8; color: #c5ccee;
        }
        :not(pre) > code {
          background: var(--bg3); padding: 2px 7px;
          border-radius: 5px; font-size: 0.82em; color: var(--accent);
        }
        .kw { color: var(--accent2); }
        .str { color: var(--green); }
        .cm { color: #4a5270; }
        .fn { color: var(--accent4); }
        .nv { color: var(--accent3); }

        /* TABLES */
        .tbl-wrap { overflow-x: auto; margin: 1.8rem 0; }
        table { width: 100%; border-collapse: collapse; font-size: 0.84rem; }
        thead th {
          font-family: 'DM Mono', monospace; font-size: 0.68rem;
          text-transform: uppercase; letter-spacing: 0.08em;
          color: var(--accent); padding: 0.75rem 1rem;
          border-bottom: 1px solid var(--border); text-align: left; white-space: nowrap;
        }
        tbody td { padding: 0.65rem 1rem; border-bottom: 1px solid var(--border); color: var(--muted); }
        tbody tr:hover td { background: rgba(255,255,255,0.02); }
        .hot { color: var(--green); font-weight: 600; }
        .warm { color: var(--accent4); font-weight: 600; }
        .cold { color: var(--muted); }

        .badge {
          display: inline-block; padding: 2px 9px;
          border-radius: 100px; font-size: 0.68rem;
          font-family: 'DM Mono', monospace; font-weight: 500;
        }
        .b-call    { background: rgba(74,222,128,0.1);  color: var(--green); }
        .b-verify  { background: rgba(250,204,21,0.1);  color: var(--accent4); }
        .b-skip    { background: rgba(248,113,113,0.1); color: var(--red); }
        .b-nurture { background: rgba(167,139,250,0.1); color: var(--accent2); }

        /* PIPELINE */
        .pipeline { display: flex; flex-wrap: wrap; gap: 0; margin: 2rem 0; }
        .pipe-step {
          flex: 1; min-width: 130px;
          background: var(--bg2); border: 1px solid var(--border);
          padding: 1.1rem 1rem; position: relative;
        }
        .pipe-step:first-child { border-radius: 10px 0 0 10px; }
        .pipe-step:last-child  { border-radius: 0 10px 10px 0; }
        .pipe-arr {
          position: absolute; right: -12px; top: 50%;
          transform: translateY(-50%);
          color: var(--muted); font-size: 1.1rem; z-index: 2;
        }
        .pipe-n { font-family: 'DM Mono', monospace; font-size: 0.63rem; color: var(--accent); margin-bottom: 0.25rem; }
        .pipe-t { font-family: 'Syne', sans-serif; font-size: 0.83rem; font-weight: 600; color: #fff; margin-bottom: 0.2rem; }
        .pipe-s { font-size: 0.72rem; color: var(--muted); }

        /* SOURCES GRID */
        .src-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin: 1.8rem 0; }
        .src-card {
          background: var(--bg2); border: 1px solid var(--border);
          border-radius: 10px; padding: 1.1rem 1.2rem;
        }
        .src-region { font-family: 'DM Mono', monospace; font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--accent); margin-bottom: 0.4rem; }
        .src-name { font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 600; color: #fff; margin-bottom: 0.3rem; }
        .src-desc { font-size: 0.75rem; color: var(--muted); }

        /* BUCKET CARDS */
        .bucket-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; margin: 1.8rem 0; }
        .bucket-card { border-radius: 10px; padding: 1.2rem; border: 1px solid; }
        .bk-hot    { border-color: rgba(74,222,128,0.2);  background: rgba(74,222,128,0.04); }
        .bk-verify { border-color: rgba(250,204,21,0.2);  background: rgba(250,204,21,0.04); }
        .bk-nurture{ border-color: rgba(167,139,250,0.2); background: rgba(167,139,250,0.04); }
        .bk-ignore { border-color: rgba(248,113,113,0.18);background: rgba(248,113,113,0.03); }
        .bk-label  { font-family: 'DM Mono', monospace; font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 0.5rem; }
        .bk-hot .bk-label    { color: var(--green); }
        .bk-verify .bk-label { color: var(--accent4); }
        .bk-nurture .bk-label{ color: var(--accent2); }
        .bk-ignore .bk-label { color: var(--red); }
        .bk-score { font-family: 'Syne', sans-serif; font-size: 1.6rem; font-weight: 800; color: #fff; line-height: 1; margin-bottom: 0.3rem; }
        .bk-desc  { font-size: 0.75rem; color: var(--muted); }

        /* TOOL GRID */
        .tool-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; margin: 1.8rem 0; }
        .tool-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 10px; padding: 1.2rem 1.3rem; }
        .tool-icon { font-size: 1.4rem; margin-bottom: 0.5rem; }
        .tool-name { font-family: 'Syne', sans-serif; font-weight: 600; font-size: 0.9rem; color: #fff; margin-bottom: 0.3rem; }
        .tool-desc { font-size: 0.77rem; color: var(--muted); }

        /* STEP */
        .step-hd { display: flex; align-items: center; gap: 10px; margin-bottom: 0.7rem; }
        .step-badge {
          width: 32px; height: 32px; border-radius: 50%;
          border: 1px solid var(--border-accent);
          background: rgba(112,184,255,0.08);
          display: flex; align-items: center; justify-content: center;
          font-family: 'DM Mono', monospace; font-size: 0.72rem;
          color: var(--accent); flex-shrink: 0;
        }

        /* RANK TABLE */
        .rn { font-family: 'DM Mono', monospace; font-size: 0.72rem; color: var(--accent); }
        .co { color: #fff; font-weight: 500; }

        /* DIVIDER */
        .divider { height: 1px; background: linear-gradient(90deg, transparent, var(--border), transparent); margin: 4rem 0; }

        /* FOOTER */
        footer {
          border-top: 1px solid var(--border);
          padding: 2.5rem 2rem; text-align: center;
          font-size: 0.78rem; color: var(--muted);
          font-family: 'DM Mono', monospace;
        }
        footer a { color: var(--accent); text-decoration: none; }

        @media (max-width: 600px) {
          .site-header { padding: 0.9rem 1rem; }
          .hero, .content { padding-left: 1.2rem; padding-right: 1.2rem; }
          .pipeline { flex-direction: column; }
          .pipe-step { border-radius: 10px !important; }
          .pipe-arr { display: none; }
          .scale-banner { grid-template-columns: 1fr; }
          h1 { font-size: 1.75rem; }
        }
      `}</style>
      <header className="site-header">
        <a href="https://mayankdigitallab.vercel.app" className="logo">mayankdigitallab</a>
        <nav className="breadcrumb">
          <a href="https://mayankdigitallab.vercel.app">home</a> / <a href="#">blog</a> / ai-dealer-intelligence
        </nav>
      </header>

      <div className="hero">
        <div className="hero-tag">
          <span className="pulse"></span>
          AI &amp; B2B Automation · Global Scale
        </div>

        <h1>
          How to Build an <span className="hl-blue">AI Dealer Intelligence</span> System That Scores, Filters &amp; <span className="hl-purple">Auto-Messages</span> Dealers — <span className="hl-orange">Anywhere in the World</span>
        </h1>

        <p className="hero-sub">
          A complete technical guide to building a dealer intelligence pipeline from scratch — scrape any marketplace globally, score every lead with AI logic, auto-route to your sales team, and fire personalized WhatsApp messages without lifting a finger. Any product. Any industry. Any country. Unlimited scale.
        </p>

        <div className="scale-banner">
          <div className="scale-item">
            <div className="scale-num">∞</div>
            <div className="scale-label">Leads — no ceiling</div>
          </div>
          <div className="scale-item">
            <div className="scale-num">195</div>
            <div className="scale-label">Countries supported</div>
          </div>
          <div className="scale-item">
            <div className="scale-num">$0</div>
            <div className="scale-label">Core infrastructure cost</div>
          </div>
        </div>

        <div className="meta-row">
          <span className="meta-item"><span className="dot"></span> Mayank Digital Lab</span>
          <span className="meta-item"><span className="dot"></span> April 6, 2026</span>
          <span className="meta-item"><span className="dot"></span> 14 min read</span>
          <span className="meta-item"><span className="dot"></span> Apps Script · Twilio · Firecrawl · Make.com</span>
        </div>

        <div className="toc-box">
          <h4>// Table of Contents</h4>
          <ol>
            <li><a href="#problem">The Problem: Sales Teams Flying Blind on Dealer Data</a></li>
            <li><a href="#scope">What This System Can Actually Do (Global Scope)</a></li>
            <li><a href="#architecture">System Architecture Overview</a></li>
            <li><a href="#scoring">The AI Dealer Scoring Engine (1–10 Logic)</a></li>
            <li><a href="#step1">Step 1 — Scrape Dealer Data from Any Marketplace</a></li>
            <li><a href="#step2">Step 2 — Score &amp; Filter with Google Apps Script</a></li>
            <li><a href="#step3">Step 3 — Build the 5-Tab Live Dashboard</a></li>
            <li><a href="#step4">Step 4 — Automate WhatsApp Outreach with Twilio</a></li>
            <li><a href="#step5">Step 5 — Deploy, Trigger &amp; Run on Autopilot</a></li>
            <li><a href="#results">Sample Output: Scored Dealer Table</a></li>
            <li><a href="#scale">Scaling Beyond Google Sheets</a></li>
            <li><a href="#next">What's Next: Make.com, AI Personalization &amp; CRM Sync</a></li>
          </ol>
        </div>
      </div>

      <main className="content">
        {/* The main content sections go here */}
        <section id="problem">
          <h2><span className="num">01</span> The Problem: Sales Teams Flying Blind on Dealer Data</h2>
          <p>
            Picture this: your sales team has just pulled a list of 5,000 potential dealers from a marketplace. Hardware shops, fabricators, distributors, construction suppliers — all mixed together with no signal on which ones are actually worth calling. They start dialing randomly. Three hours later, they've reached 40 businesses, 30 of which were completely irrelevant.
          </p>
          <p>
            This is the default state for most B2B manufacturers and distributors. Dealer acquisition is manual, slow, and expensive — not because the data doesn't exist, but because no one has built a system to <em>prioritize</em> it intelligently.
          </p>
          <p>
            The AI dealer intelligence pipeline solves this entirely. Every lead gets a score. Every score maps to an action. Every action triggers automatically — without a human in the loop.
          </p>
          <div className="callout info">
            <span className="callout-icon">ℹ</span>
            <div>
              <div className="ct">Who this guide is for</div>
              <p>B2B manufacturers, national distributors, and sales ops teams who have dealer/distributor networks to build — in any country, any industry. No prior coding experience required beyond basic JavaScript comfort.</p>
            </div>
          </div>
        </section>

        <section id="scope">
          <h2><span className="num">02</span> What This System Can Actually Do (Global Scope)</h2>
          <p>
            This is not a tool limited to one country or one marketplace. The pipeline is designed to work with <strong>any publicly listed dealer data source, anywhere in the world.</strong>
          </p>

          <h3>Supported Data Sources</h3>
          <div className="src-grid">
            <div className="src-card">
              <div className="src-region">South Asia</div>
              <div className="src-name">IndiaMart, JustDial, Tradeindia</div>
              <div className="src-desc">India's largest B2B and SME marketplaces</div>
            </div>
            <div className="src-card">
              <div className="src-region">Global B2B</div>
              <div className="src-name">Alibaba, Global Sources</div>
              <div className="src-desc">Asia-Pacific and worldwide manufacturer/distributor directories</div>
            </div>
            <div className="src-card">
              <div className="src-region">North America</div>
              <div className="src-name">Thomasnet, Kompass</div>
              <div className="src-desc">US and European industrial supplier directories</div>
            </div>
            <div className="src-card">
              <div className="src-region">General</div>
              <div className="src-name">Google Maps, Yellow Pages</div>
              <div className="src-desc">Local business listings in any country</div>
            </div>
            <div className="src-card">
              <div className="src-region">Professional</div>
              <div className="src-name">LinkedIn Sales Navigator</div>
              <div className="src-desc">Decision-maker contacts at distributor companies worldwide</div>
            </div>
            <div className="src-card">
              <div className="src-region">Custom</div>
              <div className="src-name">Any public website</div>
              <div className="src-desc">Trade association directories, government vendor lists, chamber of commerce portals</div>
            </div>
          </div>

          <h3>Scale — No Upper Limit</h3>
          <ul>
            <li>Firecrawl can process hundreds of thousands of pages per crawl job</li>
            <li>Google Sheets handles up to ~500,000 rows comfortably</li>
            <li>For larger datasets, swap Sheets for BigQuery or Supabase — same scoring logic applies</li>
            <li>Twilio WhatsApp scales to millions of messages per month on a business account</li>
          </ul>

          <div className="callout tip">
            <span className="callout-icon">✓</span>
            <div>
              <div className="ct">Adaptable to any industry</div>
              <p>The scoring engine uses keyword-based business type matching. Swap the keywords and score weights to fit your product — roofing materials, FMCG, industrial equipment, pharmaceuticals, agrochemicals, electronics. The architecture is identical.</p>
            </div>
          </div>
        </section>

        <section id="architecture">
          <h2><span className="num">03</span> System Architecture Overview</h2>
          <p>Five components, all free or near-zero cost at the core level:</p>

          <div className="pipeline">
            <div className="pipe-step">
              <div className="pipe-n">01</div>
              <div className="pipe-t">Any Marketplace</div>
              <div className="pipe-s">Raw dealer data source</div>
              <div className="pipe-arr">›</div>
            </div>
            <div className="pipe-step">
              <div className="pipe-n">02</div>
              <div className="pipe-t">Firecrawl</div>
              <div className="pipe-s">Web scraping → CSV</div>
              <div className="pipe-arr">›</div>
            </div>
            <div className="pipe-step">
              <div className="pipe-n">03</div>
              <div className="pipe-t">Apps Script</div>
              <div className="pipe-s">AI scoring + filtering</div>
              <div className="pipe-arr">›</div>
            </div>
            <div className="pipe-step">
              <div className="pipe-n">04</div>
              <div className="pipe-t">Google Sheets</div>
              <div className="pipe-s">5-tab live dashboard</div>
              <div className="pipe-arr">›</div>
            </div>
            <div className="pipe-step">
              <div className="pipe-n">05</div>
              <div className="pipe-t">Twilio</div>
              <div className="pipe-s">WhatsApp automation</div>
            </div>
          </div>

          <div className="tool-grid">
            <div className="tool-card">
              <div className="tool-icon">📊</div>
              <div className="tool-name">Google Sheets + Apps Script</div>
              <div className="tool-desc">Free · Core data store and automation engine</div>
            </div>
            <div className="tool-card">
              <div className="tool-icon">🔥</div>
              <div className="tool-name">Firecrawl</div>
              <div className="tool-desc">Freemium · Structured web scraping from any marketplace</div>
            </div>
            <div className="tool-card">
              <div className="tool-icon">💬</div>
              <div className="tool-name">Twilio WhatsApp API</div>
              <div className="tool-desc">~$0.005/msg · Outreach and sales rep alerts</div>
            </div>
            <div className="tool-card">
              <div className="tool-icon">⚙️</div>
              <div className="tool-name">Make.com (optional)</div>
              <div className="tool-desc">Freemium · Advanced multi-step workflow triggers</div>
            </div>
          </div>
        </section>

        <section id="scoring">
          <h2><span className="num">04</span> The AI Dealer Scoring Engine (1–10 Logic)</h2>
          <p>
            Every dealer gets a score from 1 to 10 based on three weighted signals: business type fit, location tier, and verification status. The score determines the bucket — and the bucket determines the automated action.
          </p>

          <h3>Base Score by Business Type</h3>
          <p>Customize the categories and weights to match your product. The example below is for a building materials manufacturer:</p>
          <div className="tbl-wrap">
            <table>
              <thead>
                <tr><th>Business Type</th><th>Base Score</th><th>Why It Scores High</th></tr>
              </thead>
              <tbody>
                <tr><td>Direct product category (e.g. Roofing, PC Sheets)</td><td className="hot">9.5</td><td>Already sells your product category</td></tr>
                <tr><td>Adjacent material (e.g. Aluminium, Glazing)</td><td className="hot">9.0</td><td>Same buyer profile, high conversion</td></tr>
                <tr><td>Hardware / Building supplies</td><td className="warm">8.5</td><td>Strong channel fit</td></tr>
                <tr><td>Fabrication / Steel</td><td className="warm">8.5</td><td>Industrial buyer, infrastructure projects</td></tr>
                <tr><td>Plastic / Polymer distributor</td><td className="warm">8.0</td><td>Material familiarity</td></tr>
                <tr><td>Engineering / Construction</td><td className="cold">7.0</td><td>Broad fit, lower purchase intent</td></tr>
                <tr><td>Unrelated / Generic retail</td><td className="cold">3.0–5.0</td><td>Unlikely channel partner</td></tr>
              </tbody>
            </table>
          </div>

          <h3>Score Modifiers</h3>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Signal</th><th>Modifier</th></tr></thead>
              <tbody>
                <tr><td>GST / VAT / Tax verified</td><td className="hot">+0.5</td></tr>
                <tr><td>Tier-1 city (metro, high-volume market)</td><td className="hot">+0.3</td></tr>
                <tr><td>Tier-2 city (growing secondary market)</td><td className="warm">+0.1</td></tr>
                <tr><td>Competitor dealer detected</td><td className="cold">FLAG → Auto-remove</td></tr>
              </tbody>
            </table>
          </div>

          <h3>The Four Dealer Buckets</h3>
          <div className="bucket-grid">
            <div className="bucket-card bk-hot">
              <div className="bk-label">Hot Auto Lead</div>
              <div className="bk-score">9.0+</div>
              <div className="bk-desc">Call immediately. WhatsApp fires automatically within minutes.</div>
            </div>
            <div className="bucket-card bk-verify">
              <div className="bk-label">Verify First</div>
              <div className="bk-score">7.5–8.9</div>
              <div className="bk-desc">Confirm business type or GST before committing outreach.</div>
            </div>
            <div className="bucket-card bk-nurture">
              <div className="bk-label">Nurture</div>
              <div className="bk-score">5.0–7.4</div>
              <div className="bk-desc">Monthly drip. Worth developing over time.</div>
            </div>
            <div className="bucket-card bk-ignore">
              <div className="bk-label">Skip / Ignore</div>
              <div className="bk-score">&lt;5.0</div>
              <div className="bk-desc">Filtered out. Competitors auto-removed before output.</div>
            </div>
          </div>
        </section>

        <div className="divider"></div>

        <section id="step1">
          <h2><span className="num">05</span> Step 1 — Scrape Dealer Data from Any Marketplace</h2>

          <div className="step-hd">
            <div className="step-badge">1A</div>
            <h3 style={{margin:0}}>Configure Firecrawl for Your Target Source</h3>
          </div>
          <p>
            <a href="https://firecrawl.dev" target="_blank" rel="noopener">Firecrawl</a> is a web crawling API that returns structured data from any website. Point it at your marketplace search results and it returns clean JSON or CSV — no manual copy-paste needed.
          </p>

          <pre><code><span className="cm">// Example search URL patterns (replace with your marketplace + product)</span>
<span className="cm">// IndiaMart (India)</span>
https://www.indiamart.com/search.mp?ss=YOUR+PRODUCT+KEYWORD

<span className="cm">// Thomasnet (USA)</span>
https://www.thomasnet.com/search/?searchterm=YOUR+PRODUCT

<span className="cm">// Alibaba (Global)</span>
https://www.alibaba.com/trade/search?SearchText=YOUR+PRODUCT

<span className="cm">// Google Maps (any country)</span>
https://www.google.com/maps/search/dealer+YOUR+PRODUCT+CITY
<span className="lang">URL patterns</span></code></pre>

          <div className="step-hd" style={{marginTop:'2rem'}}>
            <div className="step-badge">1B</div>
            <h3 style={{margin:0}}>Required CSV Column Structure</h3>
          </div>
          <p>Your scraped output must have at minimum these columns for the scoring engine to work. Column names can vary — map them in the script:</p>

          <pre><code>Company, City, State/Region, Phone, Source URL, Verified (GST/VAT/Tax)

<span className="cm">// Example rows (fictional companies for illustration):</span>
<span className="str">"RoofTech Supplies Ltd"</span>,    <span className="str">"Example City"</span>,  <span className="str">"Region A"</span>, <span className="str">"98XXXXXXXX"</span>, <span className="str">"https://..."</span>, <span className="str">"Verified"</span>
<span className="str">"AlphaFab Works"</span>,            <span className="str">"Example City"</span>,  <span className="str">"Region B"</span>, <span className="str">"70XXXXXXXX"</span>, <span className="str">"https://..."</span>, <span className="str">"Not Verified"</span>
<span className="str">"Metro Hardware Depot"</span>,      <span className="str">"Metro City"</span>,    <span className="str">"Region A"</span>, <span className="str">"91XXXXXXXX"</span>, <span className="str">"https://..."</span>, <span className="str">"Verified"</span>
<span className="str">"Eastern Glazing Co."</span>,       <span className="str">"Port City"</span>,     <span className="str">"Region C"</span>, <span className="str">"83XXXXXXXX"</span>, <span className="str">"https://..."</span>, <span className="str">"Verified"</span>
<span className="lang">CSV</span></code></pre>

          <div className="callout warn">
            <span className="callout-icon">⚠</span>
            <div>
              <div className="ct">Always clean phone numbers before processing</div>
              <p>Marketplace listings often include country codes, spaces, or dashes. Strip everything non-numeric and keep only the last 10 digits (or your country's standard). This ensures WhatsApp delivery works correctly.</p>
            </div>
          </div>
        </section>

        <section id="step2">
          <h2><span className="num">06</span> Step 2 — Score &amp; Filter with Google Apps Script</h2>
          <p>
            The scoring logic runs inside Google Apps Script — a free JavaScript environment attached to your Google Sheet. Here's the complete, adaptable scoring function:
          </p>

          <pre><code><span className="kw">function</span> <span className="fn">scoreDealer</span>(businessType, city, verified, competitors) {
  <span className="kw">let</span> score = <span className="nv">5.0</span>; <span className="cm">// default baseline for unknown types</span>

  <span className="cm">// --- Step 1: Business type base score ---</span>
  <span className="cm">// Customize these keywords + weights for your product</span>
  <span className="kw">const</span> typeMap = {
    <span className="str">'roofing'</span>:      <span className="nv">9.5</span>,  <span className="str">'sheet'</span>:         <span className="nv">9.5</span>,
    <span className="str">'aluminium'</span>:    <span className="nv">9.0</span>,  <span className="str">'glazing'</span>:       <span className="nv">9.0</span>,
    <span className="str">'hardware'</span>:     <span className="nv">8.5</span>,  <span className="str">'timber'</span>:        <span className="nv">8.5</span>,
    <span className="str">'fabrication'</span>:  <span className="nv">8.5</span>,  <span className="str">'steel'</span>:         <span className="nv">8.5</span>,
    <span className="str">'plastic'</span>:      <span className="nv">8.0</span>,  <span className="str">'polymer'</span>:       <span className="nv">8.0</span>,
    <span className="str">'engineering'</span>:  <span className="nv">7.0</span>,  <span className="str">'construction'</span>:  <span className="nv">7.0</span>
  };

  <span className="kw">const</span> lowerType = businessType.toLowerCase();
  <span className="kw">for</span> (<span className="kw">const</span> [keyword, baseScore] <span className="kw">of</span> Object.entries(typeMap)) {
    <span className="kw">if</span> (lowerType.includes(keyword)) {
      score = baseScore;
      <span className="kw">break</span>;
    }
  }

  <span className="cm">// --- Step 2: Auto-remove competitors ---</span>
  <span className="kw">const</span> lowerComp = competitors.map(c => c.toLowerCase());
  <span className="kw">if</span> (lowerComp.some(c => lowerType.includes(c))) {
    <span className="kw">return</span> { score: <span className="nv">0</span>, bucket: <span className="str">'IGNORE'</span>, flag: <span className="str">'COMPETITOR'</span> };
  }

  <span className="cm">// --- Step 3: Verification modifier ---</span>
  <span className="kw">if</span> (verified === <span className="str">'Verified'</span>) score += <span className="nv">0.5</span>;

  <span className="cm">// --- Step 4: City tier modifier ---</span>
  <span className="cm">// Define your own tier-1 and tier-2 cities per country/region</span>
  <span className="kw">const</span> tier1Cities = [<span className="str">'metro'</span>, <span className="str">'capital'</span>, <span className="str">'port'</span>]; <span className="cm">// replace with real cities</span>
  <span className="kw">const</span> tier2Cities = [<span className="str">'secondary'</span>, <span className="str">'regional'</span>];      <span className="cm">// replace with real cities</span>
  <span className="kw">const</span> lowerCity = city.toLowerCase();

  <span className="kw">if</span> (tier1Cities.some(c => lowerCity.includes(c))) score += <span className="nv">0.3</span>;
  <span className="kw">else if</span> (tier2Cities.some(c => lowerCity.includes(c))) score += <span className="nv">0.1</span>;

  score = Math.min(score, <span className="nv">10</span>);

  <span className="cm">// --- Step 5: Assign bucket ---</span>
  <span className="kw">const</span> bucket =
    score >= <span className="nv">9.0</span> ? <span className="str">'HOT AUTO LEAD'</span> :
    score >= <span className="nv">7.5</span> ? <span className="str">'VERIFY FIRST'</span>  :
    score >= <span className="nv">5.0</span> ? <span className="str">'NURTURE'</span>        : <span className="str">'IGNORE'</span>;

  <span className="kw">return</span> { score, bucket, flag: <span className="str">'OK'</span> };
}
<span className="lang">Google Apps Script</span></code></pre>

          <h3>Apply Color-Coding to Rows</h3>
          <pre><code><span className="kw">function</span> <span className="fn">colorByBucket</span>(sheet, row, bucket) {
  <span className="kw">const</span> palette = {
    <span className="str">'HOT AUTO LEAD'</span>: <span className="str">'#d9ead3'</span>,  <span className="cm">// green</span>
    <span className="str">'VERIFY FIRST'</span>:  <span className="str">'#fce5cd'</span>,  <span className="cm">// orange</span>
    <span className="str">'NURTURE'</span>:       <span className="str">'#cfe2f3'</span>,  <span className="cm">// blue</span>
    <span className="str">'IGNORE'</span>:        <span className="str">'#f4cccc'</span>   <span className="cm">// red</span>
  };
  sheet.getRange(row, <span className="nv">1</span>, <span className="nv">1</span>, <span className="nv">13</span>)
       .setBackground(palette[bucket] || <span className="str">'#ffffff'</span>);
}
<span className="lang">Google Apps Script</span></code></pre>

          <div className="callout tip">
            <span className="callout-icon">✓</span>
            <div>
              <div className="ct">Performance: always batch-write data</div>
              <p>Never write row by row inside a loop — it's 100x slower. Build a 2D array of all processed rows, then write in one call: <code>sheet.getRange(2, 1, data.length, 13).setValues(data)</code></p>
            </div>
          </div>
        </section>

        <section id="step3">
          <h2><span className="num">07</span> Step 3 — Build the 5-Tab Live Dashboard</h2>
          <p>Organize the Google Sheet into five purpose-built tabs, each serving a different function in your sales workflow:</p>

          <div className="tbl-wrap">
            <table>
              <thead>
                <tr><th>Tab</th><th>Contents</th><th>Primary User</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Dashboard</strong></td><td>Summary metrics, zone/region breakdown, funnel totals</td><td>Sales Manager</td></tr>
                <tr><td><strong>Hot Leads</strong></td><td>Score ≥ 9.0 dealers + call status dropdown</td><td>Sales Reps</td></tr>
                <tr><td><strong>All Dealers</strong></td><td>Full filtered dataset across all buckets</td><td>Ops / Admin</td></tr>
                <tr><td><strong>Dealer Messages</strong></td><td>Personalized WhatsApp draft per dealer</td><td>Sales Reps</td></tr>
                <tr><td><strong>Sales Alerts</strong></td><td>Auto-alert log sent to zone reps via WhatsApp</td><td>Sales Manager</td></tr>
              </tbody>
            </table>
          </div>

          <h3>Column Structure (All Dealers Tab)</h3>
          <pre><code>A: Company Name    B: City          C: State / Region
D: Business Type   E: Phone         F: Category
G: Verified        H: Source        I: Score
J: Bucket          K: WhatsApp Draft
L: Next Action     M: Flag
<span className="lang">Sheet Structure</span></code></pre>

          <h3>Call Status Dropdown (Hot Leads Tab)</h3>
          <p>Add a Data Validation dropdown in column N. Go to <strong>Data → Data Validation → List of items</strong> and enter:</p>
          <pre><code>Pending, Called, Interested, Not Interested, Callback, No Answer, Converted
<span className="lang">Dropdown values</span></code></pre>

          <div className="callout danger">
            <span className="callout-icon">!</span>
            <div>
              <div className="ct">Do not use cell formula references in your data range</div>
              <p>References like <code>=A2&amp;" "&amp;B2</code> cause <code>#REF!</code> errors when rows restructure. Always write pure values via <code>.setValue()</code> — never dynamic formula references inside your data range.</p>
            </div>
          </div>
        </section>

        <section id="step4">
          <h2><span className="num">08</span> Step 4 — Automate WhatsApp Outreach with Twilio</h2>
          <p>
            Once dealers are scored and bucketed, the system fires personalized WhatsApp messages via <a href="https://www.twilio.com/whatsapp" target="_blank" rel="noopener">Twilio's WhatsApp API</a>. Two flows run automatically: outreach to dealers, and internal alerts to your sales reps.
          </p>

          <h3>Setup: Twilio WhatsApp Sandbox (Free Testing)</h3>
          <ol>
            <li>Create a free account at <a href="https://twilio.com" target="_blank" rel="noopener">twilio.com</a></li>
            <li>Go to <strong>Messaging → Try it out → Send a WhatsApp message</strong></li>
            <li>Note your sandbox number and join keyword</li>
            <li>Send the join keyword from your test phone to activate</li>
            <li>Copy your Account SID and Auth Token from the Twilio Console dashboard</li>
          </ol>

          <h3>Dealer Outreach Message Function</h3>
          <pre><code><span className="kw">function</span> <span className="fn">sendDealerOutreach</span>(phone, companyName, city, productCategory) {
  <span className="kw">const</span> ACCOUNT_SID = <span className="str">'YOUR_TWILIO_ACCOUNT_SID'</span>;
  <span className="kw">const</span> AUTH_TOKEN  = <span className="str">'YOUR_TWILIO_AUTH_TOKEN'</span>;
  <span className="kw">const</span> FROM_NUMBER = <span className="str">'whatsapp:+1XXXXXXXXXX'</span>; <span className="cm">// your Twilio sandbox / business number</span>
  <span className="kw">const</span> TO_NUMBER   = <span className="str">`whatsapp:+${phone}`</span>;

  <span className="kw">const</span> messageBody = [
    <span className="str">`Hello, we are reaching out to ${companyName} in ${city}.`</span>,
    <span className="str">`We manufacture ${productCategory} and are looking for authorized`</span>,
    <span className="str">`dealers in your area. Interested in a partnership?`</span>,
    <span className="str">`Reply YES for product details and pricing.`</span>
  ].join(<span className="str">' '</span>);

  <span className="kw">const</span> endpoint = <span className="str">`https://api.twilio.com/2010-04-01/Accounts/${ACCOUNT_SID}/Messages.json`</span>;
  <span className="kw">const</span> credentials = <span className="fn">Utilities</span>.base64Encode(<span className="str">`${ACCOUNT_SID}:${AUTH_TOKEN}`</span>);

  <span className="fn">UrlFetchApp</span>.fetch(endpoint, {
    method:  <span className="str">'post'</span>,
    headers: { Authorization: <span className="str">`Basic ${credentials}`</span> },
    payload: { From: FROM_NUMBER, To: TO_NUMBER, Body: messageBody }
  });
}
<span className="lang">Google Apps Script</span></code></pre>

          <h3>Internal Sales Rep Alert Function</h3>
          <pre><code><span className="kw">function</span> <span className="fn">sendRepAlert</span>(repPhone, dealer) {
  <span className="kw">const</span> alertLines = [
    <span className="str">`HOT LEAD ALERT`</span>,
    <span className="str">`Company : ${dealer.company}`</span>,
    <span className="str">`Score   : ${dealer.score}/10`</span>,
    <span className="str">`Phone   : ${dealer.phone}`</span>,
    <span className="str">`City    : ${dealer.city}`</span>,
    <span className="str">`Zone    : ${dealer.zone}`</span>,
    <span className="str">`Bucket  : ${dealer.bucket}`</span>,
    <span className="str">`Action  : Call within 24 hours`</span>
  ];
  <span className="cm">// ... use the same Twilio fetch, TO = repPhone</span>
}
<span className="lang">Google Apps Script</span></code></pre>

          <div className="callout tip">
            <span className="callout-icon">✓</span>
            <div>
              <div className="ct">Switching from sandbox to production</div>
              <p>Only two lines change: <code>ACCOUNT_SID</code> and <code>AUTH_TOKEN</code>. Everything else — the message logic, the sheet integration, the triggers — stays identical. Always test on sandbox first, then swap credentials for production.</p>
            </div>
          </div>
        </section>

        <section id="step5">
          <h2><span className="num">09</span> Step 5 — Deploy, Trigger &amp; Run on Autopilot</h2>

          <div className="step-hd">
            <div className="step-badge">A</div>
            <h3 style={{margin:0}}>Paste the Script and Authorize</h3>
          </div>
          <p>Open your Google Sheet → <strong>Extensions → Apps Script</strong>. Paste in all functions (scoring, bucketing, formatting, Twilio). Save and run once to grant the required permissions: Sheets, UrlFetch, Drive.</p>

          <div className="step-hd">
            <div className="step-badge">B</div>
            <h3 style={{margin:0}}>The Master Function</h3>
          </div>
          <pre><code><span className="kw">function</span> <span className="fn">runDealerIntelligence</span>() {
  <span className="fn">clearAllSheets</span>();                   <span className="cm">// wipe old data</span>
  <span className="kw">const</span> raw     = <span className="fn">loadDealersFromCSV</span>();  <span className="cm">// read uploaded CSV</span>
  <span className="kw">const</span> scored  = <span className="fn">scoreDealers</span>(raw);     <span className="cm">// apply scoring engine</span>
  <span className="fn">writeToAllSheets</span>(scored);             <span className="cm">// populate all 5 tabs</span>
  <span className="fn">applyBucketFormatting</span>();              <span className="cm">// color-code rows</span>
  <span className="fn">sendHotLeadAlerts</span>(scored);           <span className="cm">// fire WhatsApp alerts</span>
}
<span className="lang">Google Apps Script</span></code></pre>

          <div className="step-hd">
            <div className="step-badge">C</div>
            <h3 style={{margin:0}}>Set a Daily Trigger for Full Autopilot</h3>
          </div>
          <p>In Apps Script → <strong>Triggers</strong>, add a time-driven trigger: run <code>runDealerIntelligence</code> every morning at 8 AM. New data gets processed overnight. Your team wakes up to a fully scored, color-coded, WhatsApp-ready lead dashboard — every single day.</p>

          <div className="callout info">
            <span className="callout-icon">ℹ</span>
            <div>
              <div className="ct">Make.com for advanced workflow control</div>
              <p>Connect Make.com via Google Sheets webhook to trigger messages only when specific conditions are met — like when a rep marks a lead "Interested," or when a new row is added above score 9.0. No additional code required; Make.com reads directly from the sheet.</p>
            </div>
          </div>
        </section>

        <div className="divider"></div>

        <section id="results">
          <h2><span className="num">10</span> Sample Output: Scored Dealer Table</h2>
          <p>
            Below is an example output table using fictional company names to illustrate what the scored dashboard looks like in practice. Your real output will populate with actual scraped data.
          </p>

          <div className="tbl-wrap">
            <table>
              <thead>
                <tr><th>#</th><th>Company (Example)</th><th>City</th><th>Business Type</th><th>Score</th><th>Verified</th><th>Action</th></tr>
              </thead>
              <tbody>
                <tr><td className="rn">01</td><td className="co">RoofTech Supplies Ltd</td><td>Metro City A</td><td>Roofing / Sheets</td><td className="hot">9.8</td><td>✓</td><td><span className="badge b-call">CALL NOW</span></td></tr>
                <tr><td className="rn">02</td><td className="co">AlphaGlaze Works</td><td>Metro City A</td><td>Aluminium / Glazing</td><td className="hot">9.8</td><td>✓</td><td><span className="badge b-call">CALL NOW</span></td></tr>
                <tr><td className="rn">03</td><td className="co">Premier Hardware Depot</td><td>Port City B</td><td>Hardware / Building</td><td className="hot">9.6</td><td>✓</td><td><span className="badge b-call">CALL NOW</span></td></tr>
                <tr><td className="rn">04</td><td className="co">Eastern Fab Industries</td><td>Industrial City C</td><td>Fabrication / Steel</td><td className="hot">9.6</td><td>✓</td><td><span className="badge b-call">CALL NOW</span></td></tr>
                <tr><td className="rn">05</td><td className="co">Nexus Polymer Distributors</td><td>Metro City A</td><td>Plastic / Polymer</td><td className="hot">9.1</td><td>✓</td><td><span className="badge b-call">CALL NOW</span></td></tr>
                <tr><td className="rn">06</td><td className="co">Crown Roofing Solutions</td><td>Metro City A</td><td>Roofing / Sheets</td><td className="hot">9.3</td><td>✗</td><td><span className="badge b-call">CALL NOW</span></td></tr>
                <tr><td className="rn">07</td><td className="co">Northern Build Mart</td><td>Regional City D</td><td>Hardware</td><td className="warm">8.7</td><td>✓</td><td><span className="badge b-verify">VERIFY</span></td></tr>
                <tr><td className="rn">08</td><td className="co">Central Engineering Co.</td><td>City E</td><td>Engineering</td><td className="warm">7.8</td><td>✓</td><td><span className="badge b-verify">VERIFY</span></td></tr>
                <tr><td className="rn">09</td><td className="co">Sunridge Construction Ltd</td><td>City F</td><td>Construction</td><td className="warm">7.3</td><td>✗</td><td><span className="badge b-nurture">NURTURE</span></td></tr>
                <tr><td className="rn">10</td><td className="co">Apex Polymer Traders</td><td>Port City B</td><td>Plastic / Polymer</td><td className="warm">8.1</td><td>✓</td><td><span className="badge b-call">CALL NOW</span></td></tr>
              </tbody>
            </table>
          </div>

          <p style={{fontSize:'0.83rem', color:'var(--muted)', marginTop:'0.8rem'}}>
            All company names above are fictional examples only. Competitor dealers are auto-flagged and removed before this table is generated — they never appear in the output.
          </p>
        </section>

        <div className="divider"></div>

        <section id="scale">
          <h2><span className="num">11</span> Scaling Beyond Google Sheets</h2>
          <p>Google Sheets is the right starting point — zero cost, instant setup, no infrastructure. But as your pipeline grows, here's how to scale each layer:</p>

          <div className="tbl-wrap">
            <table>
              <thead>
                <tr><th>Scale Level</th><th>Dealer Volume</th><th>Recommended Stack</th></tr>
              </thead>
              <tbody>
                <tr><td>Starter</td><td>Up to 50,000 rows</td><td>Google Sheets + Apps Script (as described in this guide)</td></tr>
                <tr><td>Growth</td><td>50K – 500K rows</td><td>Supabase (PostgreSQL) + Apps Script or Make.com triggers</td></tr>
                <tr><td>Enterprise</td><td>500K+ rows</td><td>Google BigQuery + Cloud Functions + Looker Studio dashboard</td></tr>
              </tbody>
            </table>
          </div>

          <p>
            The scoring logic — the JavaScript functions — remains <em>identical</em> at every scale level. Only the data storage and trigger layer changes. This is by design: abstract your business logic from your infrastructure from day one.
          </p>
        </section>

        <section id="next">
          <h2><span className="num">12</span> What's Next: Make.com, AI Personalization &amp; CRM Sync</h2>

          <div className="tool-grid">
            <div className="tool-card">
              <div className="tool-icon">🔗</div>
              <div className="tool-name">Make.com Workflows</div>
              <div className="tool-desc">Conditional message triggers, multi-step approvals, CRM updates — all without code.</div>
            </div>
            <div className="tool-card">
              <div className="tool-icon">✅</div>
              <div className="tool-name">WhatsApp Business API</div>
              <div className="tool-desc">Replace sandbox with a verified business number. Required for production-scale outreach.</div>
            </div>
            <div className="tool-card">
              <div className="tool-icon">🤖</div>
              <div className="tool-name">AI Message Personalization</div>
              <div className="tool-desc">Use an LLM API to generate context-aware outreach based on each dealer's business type, city, and score.</div>
            </div>
            <div className="tool-card">
              <div className="tool-icon">📈</div>
              <div className="tool-name">Looker Studio Dashboard</div>
              <div className="tool-desc">Live conversion funnel visualization. Connect directly to your Google Sheet, zero extra infrastructure.</div>
            </div>
            <div className="tool-card">
              <div className="tool-icon">🗃️</div>
              <div className="tool-name">CRM Integration</div>
              <div className="tool-desc">Sync scored leads to HubSpot, Salesforce, or Notion automatically when status changes in the sheet.</div>
            </div>
            <div className="tool-card">
              <div className="tool-icon">🌐</div>
              <div className="tool-name">Multi-Country Expansion</div>
              <div className="tool-desc">Add new country scrape targets and city tier lists. The pipeline runs them all in parallel — same script.</div>
            </div>
          </div>

          <div className="callout tip">
            <span className="callout-icon">✓</span>
            <div>
              <div className="ct">Applying for WhatsApp Business API</div>
              <p>You need a Meta Business account, a verified business phone number, and pre-approved message templates. Approval takes 2–5 business days. A BSP (Business Solution Provider) like Twilio handles the Meta integration — you don't need a direct Meta partnership.</p>
            </div>
          </div>
        </section>

        <div className="divider"></div>

        <section>
          <h2>Build This for Your Business</h2>
          <p>
            Every core component in this pipeline is either free or costs pennies per interaction. The real investment is 2–3 days of focused setup. After that, your sales team has a system that prioritizes thousands of dealer leads automatically — every single day — without lifting a finger.
          </p>
          <p>
            The architecture works for any B2B product with a dealer or distributor network: building materials, FMCG, industrial equipment, agrochemicals, electronics, pharmaceuticals. Swap the keywords, update the city lists, point it at your marketplace of choice — and it runs.
          </p>
          <p>
            <a href="https://mayankdigitallab.vercel.app/contact" style={{color:'var(--accent)', fontWeight:500}}>→ Want help building this? Reach out at Mayank Digital Lab</a>
          </p>
        </section>

      </main>

      <footer>
        <p>Written by <a href="https://mayankdigitallab.vercel.app">Mayank Digital Lab</a> · April 2026</p>
        <p style={{marginTop:'0.5rem'}}>Tags: AI Automation · B2B Sales · Dealer Intelligence · WhatsApp Automation · Google Apps Script · Global Lead Generation</p>
      </footer>
    </div>
  );
}