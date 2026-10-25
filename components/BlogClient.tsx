"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/data/site";
import { type BlogPost } from "@/data/blogs";

interface BlogClientProps {
  initialBlogPosts: BlogPost[];
}

/* ── Cover image map (add new slugs here as blogs are published) ── */
/* RULE: Every slug MUST have its own unique image: never two slugs sharing the same photo ID.
         Use the same Pexels photo ID that was chosen for the blog's HTML hero image.
         Do NOT let any blog fall through to DEFAULT_COVER: add the entry before publishing. */
const coverImages: Record<string, string> = {
  // Man working on marketing laptop - Digital Marketing Complete Guide 2026
  "digital-marketing-complete-guide-2026":
    "https://images.pexels.com/photos/7688439/pexels-photo-7688439.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Beginner workspace with laptop - How to Use Claude AI Beginner Guide
  "how-to-use-claude-ai-beginners-guide":
    "https://images.pexels.com/photos/5793947/pexels-photo-5793947.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Person on laptop in cozy interior - How to Start Freelancing 2026
  "how-to-start-freelancing-2026-beginner-guide":
    "https://images.pexels.com/photos/9052803/pexels-photo-9052803.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Currency notes on laptop with charts - How to Make Money With AI 2026
  "how-to-make-money-with-ai-2026":
    "https://images.pexels.com/photos/5980800/pexels-photo-5980800.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Indian small business shop owner - AI Tools for Small Business India 2026
  "ai-tools-small-business-india-2026":
    "https://images.pexels.com/photos/12495827/pexels-photo-12495827.jpeg?auto=compress&cs=tinysrgb&w=800",
  // WhatsApp logo on smartphone - Automate WhatsApp Marketing With AI
  "automate-whatsapp-marketing-ai":
    "https://images.pexels.com/photos/20716657/pexels-photo-20716657.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Modern control panel with switches - n8n Automation Workflows Examples
  "n8n-automation-workflows-examples":
    "https://images.pexels.com/photos/3582392/pexels-photo-3582392.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Abstract data visualisation with pie charts - Best AI Tools for Digital Marketing 2026
  "best-ai-tools-digital-marketing-2026":
    "https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer at multiple monitors - Best VS Code Extensions 2026
  "best-vs-code-extensions-2026":
    "https://images.pexels.com/photos/6804080/pexels-photo-6804080.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer typing intensely on laptop - Cursor vs VS Code vs Windsurf 2026
  "cursor-vs-vs-code-vs-windsurf-2026":
    "https://images.pexels.com/photos/12902862/pexels-photo-12902862.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Shipping containers on cargo vessel - Docker for Beginners guide
  "docker-for-beginners-guide":
    "https://images.pexels.com/photos/8555366/pexels-photo-8555366.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Data center server racks with blue illumination - Vercel vs Netlify vs Railway 2026
  "vercel-vs-netlify-vs-railway-2026":
    "https://images.pexels.com/photos/17323801/pexels-photo-17323801.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer at laptop with code on screen - Claude Console vs Claude Code 2026
  "claude-console-vs-claude-code-2026":
    "https://images.pexels.com/photos/12899149/pexels-photo-12899149.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Programmer with multiple monitors - Claude API Pricing guide
  "claude-api-pricing-guide":
    "https://images.pexels.com/photos/9553909/pexels-photo-9553909.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer focused on coding workspace - Best Claude Prompts for Developers
  "best-claude-prompts-developers-2026":
    "https://images.pexels.com/photos/16129728/pexels-photo-16129728.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop with AI chatbot interface in dark mode - Claude vs ChatGPT vs Gemini 2026
  "claude-vs-chatgpt-vs-gemini-2026":
    "https://images.pexels.com/photos/30530412/pexels-photo-30530412.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Smartphone with AI chat interface - Build a Chatbot with Claude API
  "build-chatbot-claude-api-guide":
    "https://images.pexels.com/photos/31466991/pexels-photo-31466991.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop showing Google Analytics dashboard - SEO Agency in Gurugram guide
  "seo-agency-gurugram-guide":
    "https://images.pexels.com/photos/139387/pexels-photo-139387.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Smartphone showing Instagram and LinkedIn social media apps - Social Media Marketing Agency Gurugram
  "social-media-marketing-agency-gurugram-guide":
    "https://images.pexels.com/photos/15406294/pexels-photo-15406294.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Team celebrating success around conference table - Digital Marketing Agency Ghaziabad 2026
  "digital-marketing-agency-ghaziabad-2026":
    "https://images.pexels.com/photos/6476785/pexels-photo-6476785.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop showing ChatGPT homepage by window - Rank on ChatGPT Gemini Perplexity Delhi NCR
  "how-to-rank-on-chatgpt-gemini-perplexity-delhi-ncr":
    "https://images.pexels.com/photos/16037278/pexels-photo-16037278.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Smartphone with ChatGPT on Apple laptop in leafy environment - AEO Answer Engine Optimization India
  "aeo-answer-engine-optimization-india":
    "https://images.pexels.com/photos/20870794/pexels-photo-20870794.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Person wearing glasses using AI software on laptop - LLM SEO small business Delhi NCR
  "llm-seo-small-business-delhi-ncr":
    "https://images.pexels.com/photos/16094046/pexels-photo-16094046.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Digital marketing platforms comparison - Facebook vs Google Ads India ROI 2026
  "facebook-vs-google-ads-india-roi-2026":
    "https://images.pexels.com/photos/6802049/pexels-photo-6802049.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Focused individual typing on laptop running AI software - Write content cited by AI India
  "write-content-cited-by-ai-india":
    "https://images.pexels.com/photos/16094043/pexels-photo-16094043.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Robot arm assisting a professional with book and coffee - AI Automation Agency Delhi NCR
  "ai-automation-agency-delhi-ncr":
    "https://images.pexels.com/photos/8439069/pexels-photo-8439069.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Smartphone showing LinkedIn app on orange background - LinkedIn B2B Marketing Delhi NCR
  "linkedin-marketing-b2b-delhi-ncr":
    "https://images.pexels.com/photos/16564260/pexels-photo-16564260.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Remote work analytics dashboard on laptop - SEO vs GEO 2026
  "seo-vs-geo-2026":
    "https://images.pexels.com/photos/5882683/pexels-photo-5882683.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop with analytics dashboard - Traditional SEO vs AI SEO India 2026
  "traditional-seo-vs-ai-seo-india-2026":
    "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Hands typing on a laptop with the ChatGPT interface visible - What is GEO India 2026
  "what-is-geo-india-2026":
    "https://images.pexels.com/photos/16094039/pexels-photo-16094039.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Two business colleagues in modern office discussing AI search strategy - GEO agency Gurugram
  "geo-agency-gurugram":
    "https://images.pexels.com/photos/7651562/pexels-photo-7651562.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Hand holding smartphone displaying WhatsApp app screen - WhatsApp AI chatbot India
  "whatsapp-ai-chatbot-india-guide":
    "https://images.pexels.com/photos/4132538/pexels-photo-4132538.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Two business team members reviewing sales pipeline graphs on a laptop - CRM automation India
  "crm-automation-india-guide":
    "https://images.pexels.com/photos/6016350/pexels-photo-6016350.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Overhead view of team discussing digital marketing strategies - Gurugram buyer's guide
  "digital-marketing-agency-gurugram-buyers-guide":
    "https://images.pexels.com/photos/6476258/pexels-photo-6476258.jpeg?auto=compress&cs=tinysrgb&w=800",
  // ChatGPT interface on computer screen - AI agents for small business
  "ai-agents-for-small-business-india-2026":
    "https://images.pexels.com/photos/16027824/pexels-photo-16027824.jpeg?auto=compress&cs=tinysrgb&w=800",
  // WordPress vs Shopify vs Custom Code comparison
  "wordpress-vs-shopify-vs-custom-code-india-2026":
    "https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Diagnosing website lead generation issues
  "website-not-getting-leads-12-reasons-fixes-2026":
    "https://images.pexels.com/photos/6963944/pexels-photo-6963944.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI vibe coding for Shopify and WordPress
  "vibe-coding-shopify-wordpress-2026":
    "https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Team comparing digital marketing agency pricing on laptop
  "digital-marketing-agency-gurugram-pricing-guide-2026":
    "https://images.pexels.com/photos/3183188/pexels-photo-3183188.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Business team comparing platform pricing on laptops
  "b2b-vs-b2c-website-cost-comparison-2026":
    "https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Analytics dashboard on laptop: Google sitelinks SEO
  "how-to-get-google-sitelinks":
    "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Sticky-note workflow board: AI automation services for small business
  "ai-automation-services-for-small-business-2026":
    "https://images.pexels.com/photos/3182814/pexels-photo-3182814.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI abstract / circuit board: blue-teal tech feel
  "what-is-mcp-model-context-protocol":
    "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Business team around a whiteboard: warm meeting scene
  "ai-dealer-intelligence-system":
    "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Analytics dashboard on screen: charts & graphs
  "complete-seo-guide-2026":
    "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Sticky-note workflow board: automation planning
  "n8n-vs-make-vs-zapier-complete-guide-2026":
    "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Server rack corridor: data center / cloud security cost
  "cloud-misconfiguration-cost-guide-2026":
    "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800",
  // UI wireframe sketches on paper: web design / ecommerce platforms
  "wordpress-shopify-future-ai-2026":
    "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Colorful network/node diagram: n8n automation flow
  "n8n-mcp-guide-2026":
    "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Online shopping cart on laptop: ecommerce / Shopify connector
  "claude-mcp-shopify-wordpress-connector-guide-2026":
    "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Person frustrated at slow website: UX / bounce rate
  "website-losing-customers-first-5-seconds-2026":
    "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Person describing to AI, AI writes code: vibe coding
  "vibe-coding-ai-assisted-development-guide-2026":
    "https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer working with multiple AI chat tools on screen: chatbot comparison
  "chatgpt-vs-claude-vs-gemini-comparison-2026":
    "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer monitoring CI/CD pipeline on multiple screens: DevOps
  "agentic-ai-devops-guide-2026":
    "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Team reviewing cloud security controls and misconfiguration risks
  "cloud-misconfiguration-security-guide-2026":
    "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer writing code on screen: IDE & code editor comparison
  "best-ide-code-editors-complete-guide-2026":
    "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Person earning money online with laptop: affiliate marketing income
  "how-to-do-affiliate-marketing-with-hostinger-2026":
    "https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer working on laptop building a website: web development pricing
  "website-cost-gurugram-2025":
    "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Business team discussing digital strategy: local SEO Gurugram
  "gurugram-business-seo-guide-2026":
    "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop and phone showing business social media pages: website vs instagram comparison
  "website-vs-instagram-page-business-2026":
    "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Glowing digital code on dark screen: AI cybersecurity risks
  "what-is-claude-mythos-ai-security-2026":
    "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Professional searching documents with AI: RAG knowledge retrieval
  "what-is-rag-retrieval-augmented-generation-2026":
    "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Programmer with multiple monitors and code on screen: AI developer tools comparison
  "best-ai-tools-for-developers-2026":
    "https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Clean productivity desk workspace: Notion guide and workflows
  "notion-complete-guide-2026":
    "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer at laptop with code: will AI replace software engineers
  "will-ai-replace-software-engineers-2026":
    "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Person typing prompt on laptop: Claude token optimization guide
  "how-to-use-claude-with-less-tokens-2026":
    "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer at computer with AI dashboard: Claude Console guide
  "how-to-use-claude-console-guide-2026":
    "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Code on laptop screen: Docker vs XAMPP vs Laragon local dev comparison
  "docker-vs-xampp-vs-laragon-local-dev-2026":
    "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Code on screen - best web developer hiring guide Delhi NCR
  "best-web-developer-delhi-ncr-2026":
    "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer at desk collaborating - custom website development Greater Noida
  "custom-website-development-greater-noida-2026":
    "https://images.pexels.com/photos/3861959/pexels-photo-3861959.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Shopping cart on mobile - e-commerce development Noida
  "ecommerce-development-noida-2026":
    "https://images.pexels.com/photos/5632381/pexels-photo-5632381.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Team reviewing web page on laptop - landing page design Delhi
  "landing-page-design-delhi-2026":
    "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Online store product on laptop - Shopify developer Faridabad
  "shopify-developer-faridabad-2026":
    "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Website mockup on monitor - web design agency Ghaziabad
  "web-design-agency-ghaziabad-2026":
    "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer coding on laptop - web developer South Delhi
  "web-developer-south-delhi-2026":
    "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Budget/pricing notepad - website cost Delhi NCR
  "website-cost-delhi-ncr-2026":
    "https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer at laptop with code - website development company Delhi NCR
  "website-development-company-delhi-ncr-2026":
    "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
  // WordPress admin dashboard on laptop - WordPress developer Noida
  "wordpress-developer-noida-2026":
    "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Business handshake / client meeting: first digital marketing client guide
  "how-to-get-first-client-digital-marketing-agency-2026":
    "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
  // SEO analytics on screen: best free SEO tools beginners
  "best-free-seo-tools-beginners-2026":
    "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI robot / chatbot interface: how AI chatbot works customer service
  "how-ai-chatbot-works-customer-service-2026":
    "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Social media ads on phone: Facebook Ads vs Google Ads comparison
  "facebook-ads-vs-google-ads-comparison-2026":
    "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Person creating content at desk: personal brand social media guide
  "how-to-build-personal-brand-social-media-2026":
    "https://images.pexels.com/photos/3153201/pexels-photo-3153201.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Server/hosting dashboard: deploy WordPress on Vercel guide
  "deploy-wordpress-vercel-guide-2026":
    "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop with web design on screen: website cost in India 2026 price guide
  "how-much-does-a-website-cost-in-india-2026":
    "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Team working on CRM dashboard: Zoho CRM automation small business
  "zoho-crm-automation-small-business-2026":
    "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Business person comparing CRM tools: Salesforce vs Zoho CRM 2026
  "salesforce-vs-zoho-crm-2026":
    "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800",
  // CRM comparison for small business: Salesforce vs Zoho small business
  "salesforce-vs-zoho-crm-small-business-2026":
    "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Business automation workflow: Zoho automation business guide
  "zoho-automation-business-guide-2026":
    "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Sales team using CRM: Salesforce automation small business
  "salesforce-automation-small-business-2026":
    "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
  // CRM dashboard on screen: what is CRM automation guide
  "what-is-crm-automation-guide-2026":
    "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Automation workflow nodes: n8n vs Zapier small business
  "n8n-vs-zapier-small-business-2026":
    "https://images.pexels.com/photos/3183132/pexels-photo-3183132.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop showing Google search: why website not showing on google
  "why-website-not-showing-on-google-2026":
    "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Team celebrating positive customer feedback: google reviews for business
  "how-to-get-google-reviews-fast-2026":
    "https://images.pexels.com/photos/3184286/pexels-photo-3184286.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Business owner checking local search: local SEO checklist small business
  "local-seo-checklist-small-business-2026":
    "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI workflow circuit: what is AI automation small business
  "what-is-ai-automation-small-business-2026":
    "https://images.pexels.com/photos/8386423/pexels-photo-8386423.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Smartphone showing social media ad: facebook ads local business
  "facebook-ads-local-business-guide-2026":
    "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer comparing platforms on laptop: wordpress vs nextjs
  "wordpress-vs-nextjs-business-website-2026":
    "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer troubleshooting DNS and hosting connection error on laptop: ERR_CONNECTION_CLOSED WordPress fix
  "err-connection-closed-wordpress-fix-2026":
    "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer typing API code on laptop: Claude API integration guide for beginners
  "claude-api-integration-guide-beginners-2026":
    "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Person working on automation network diagram: Claude MCP with n8n advanced automation
  "claude-mcp-n8n-automation-guide-2026":
    "https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop showing Anthropic Claude Console homepage: beginners guide
  "claude-console-beginners-guide-2026":
    "https://images.pexels.com/photos/4050291/pexels-photo-4050291.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Calculator and laptop showing AI cost analysis: Claude Console pricing
  "claude-console-pricing-guide-2026":
    "https://images.pexels.com/photos/4386326/pexels-photo-4386326.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer choosing between web interface and code: Claude Console vs API
  "claude-console-vs-api-difference-2026":
    "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Three AI model comparison on screens: Haiku vs Sonnet vs Opus
  "claude-haiku-vs-sonnet-vs-opus-guide-2026":
    "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Organized AI workspace with files and instructions: Claude Projects feature
  "claude-projects-feature-kaise-use-karein-2026":
    "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI generating code on developer screen: Claude se code kaise likhwao
  "claude-se-code-kaise-likhwao-guide-2026":
    "https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Three AI assistants compared on screen: Claude vs ChatGPT vs Gemini
  "claude-vs-chatgpt-vs-gemini-comparison-2026":
    "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Workflow automation with AI on developer screen: n8n aur Claude connect
  "n8n-aur-claude-connect-automation-guide-2026":
    "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800",
  // 15 powerful use cases displayed on screen: what can you do with Claude Console
  "what-can-you-do-with-claude-console-2026":
    "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Claude connecting to real tools and APIs diagram: what is MCP guide
  "what-is-mcp-model-context-protocol-guide-2026":
    "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer at laptop setting up AI discovery file: LLM.txt website guide
  "llm-txt-website-guide-2026":
    "https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer deploying website on Vercel - free hosting no expiry SSL
  "vercel-free-hosting-why-developers-switch-2026":
    "https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Jharkhand location pages ──
  // Waterfall cascading over rocks in Ranchi, Jharkhand
  "digital-marketing-agency-ranchi-2026":
    "https://images.pexels.com/photos/17777847/pexels-photo-17777847.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Tata Steel Zoological Park sculpture, Jamshedpur
  "digital-marketing-agency-jamshedpur-2026":
    "https://images.pexels.com/photos/35335711/pexels-photo-35335711.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Traditional festival celebration at Bokaro Steel City, Jharkhand
  "digital-marketing-agency-bokaro-2026":
    "https://images.pexels.com/photos/18852965/pexels-photo-18852965.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Tribal woman in traditional attire, Saraikela village, Jharkhand
  "digital-marketing-agency-lohardaga-2026":
    "https://images.pexels.com/photos/14382827/pexels-photo-14382827.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Man relaxing on riverbank in Jharkhand — Gumla forest region
  "digital-marketing-agency-gumla-2026":
    "https://images.pexels.com/photos/37562521/pexels-photo-37562521.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Bihar location pages ──
  // Marketing team reviewing analytics: Patna digital marketing
  "digital-marketing-agency-patna-2026":
    "https://images.pexels.com/photos/3182781/pexels-photo-3182781.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Golden Buddha sculpture in Gaya, Bihar
  "digital-marketing-agency-gaya-2026":
    "https://images.pexels.com/photos/7461936/pexels-photo-7461936.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Hotel reception and booking: Bodh Gaya tourism digital marketing
  "digital-marketing-agency-bodh-gaya-2026":
    "https://images.pexels.com/photos/3760072/pexels-photo-3760072.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Uttar Pradesh location pages ──
  // Holi Festival celebration in Gorakhpur, Uttar Pradesh
  "digital-marketing-agency-gorakhpur-2026":
    "https://images.pexels.com/photos/36980725/pexels-photo-36980725.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Tech office team meeting: Lucknow digital marketing
  "digital-marketing-agency-lucknow-2026":
    "https://images.pexels.com/photos/1181401/pexels-photo-1181401.jpeg?auto=compress&cs=tinysrgb&w=800",
  // SEO analytics dashboard: Prayagraj digital marketing
  "digital-marketing-agency-prayagraj-2026":
    "https://images.pexels.com/photos/3760083/pexels-photo-3760083.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Tourism and business marketing: Varanasi digital marketing
  "digital-marketing-agency-varanasi-2026":
    "https://images.pexels.com/photos/3760138/pexels-photo-3760138.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Religious tourism and local business: Mathura digital marketing
  "digital-marketing-agency-mathura-2026":
    "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── UP Major Cities - Batch 2 ──
  // Tourism, leather, hospitality: Agra digital marketing
  "digital-marketing-agency-agra-2026":
    "https://images.pexels.com/photos/3184354/pexels-photo-3184354.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Leather, FMCG, manufacturing: Kanpur digital marketing
  "digital-marketing-agency-kanpur-2026":
    "https://images.pexels.com/photos/3184355/pexels-photo-3184355.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Sports goods, manufacturing: Meerut digital marketing
  "digital-marketing-agency-meerut-2026":
    "https://images.pexels.com/photos/3184356/pexels-photo-3184356.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Furniture, Zardozi embroidery: Bareilly digital marketing
  "digital-marketing-agency-bareilly-2026":
    "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Lock manufacturers, hardware: Aligarh digital marketing
  "digital-marketing-agency-aligarh-2026":
    "https://images.pexels.com/photos/3184358/pexels-photo-3184358.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Brass handicrafts, Pital Nagri: Moradabad digital marketing
  "digital-marketing-agency-moradabad-2026":
    "https://images.pexels.com/photos/3184359/pexels-photo-3184359.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Wood carving, furniture exports: Saharanpur digital marketing
  "digital-marketing-agency-saharanpur-2026":
    "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Historical tourism, manufacturing: Jhansi digital marketing
  "digital-marketing-agency-jhansi-2026":
    "https://images.pexels.com/photos/3184361/pexels-photo-3184361.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Sugar, steel, industrial: Muzaffarnagar digital marketing
  "digital-marketing-agency-muzaffarnagar-2026":
    "https://images.pexels.com/photos/3184362/pexels-photo-3184362.jpeg?auto=compress&cs=tinysrgb&w=800",
  // NCR manufacturing, real estate: Faridabad digital marketing
  "digital-marketing-agency-faridabad-2026":
    "https://images.pexels.com/photos/3182814/pexels-photo-3182814.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Rajasthan city pages (Batch 3) ──
  "digital-marketing-agency-jodhpur-2026":
    "https://images.pexels.com/photos/3184364/pexels-photo-3184364.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-kota-2026":
    "https://images.pexels.com/photos/3184365/pexels-photo-3184365.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-bikaner-2026":
    "https://images.pexels.com/photos/3184366/pexels-photo-3184366.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-ajmer-2026":
    "https://images.pexels.com/photos/3184367/pexels-photo-3184367.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-udaipur-2026":
    "https://images.pexels.com/photos/3184368/pexels-photo-3184368.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-bhilwara-2026":
    "https://images.pexels.com/photos/3184369/pexels-photo-3184369.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-alwar-2026":
    "https://images.pexels.com/photos/3184370/pexels-photo-3184370.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-sikar-2026":
    "https://images.pexels.com/photos/3184371/pexels-photo-3184371.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-bharatpur-2026":
    "https://images.pexels.com/photos/3184372/pexels-photo-3184372.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-pali-2026":
    "https://images.pexels.com/photos/3184373/pexels-photo-3184373.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Gujarat city pages (Batch 7) ──
  "digital-marketing-agency-surat-2026":
    "https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-vadodara-2026":
    "https://images.pexels.com/photos/3184395/pexels-photo-3184395.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-rajkot-2026":
    "https://images.pexels.com/photos/3184396/pexels-photo-3184396.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-bhavnagar-2026":
    "https://images.pexels.com/photos/3184397/pexels-photo-3184397.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-jamnagar-2026":
    "https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-junagadh-2026":
    "https://images.pexels.com/photos/3184399/pexels-photo-3184399.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-gandhinagar-2026":
    "https://images.pexels.com/photos/3184400/pexels-photo-3184400.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-anand-2026":
    "https://images.pexels.com/photos/3184401/pexels-photo-3184401.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-morbi-2026":
    "https://images.pexels.com/photos/3184402/pexels-photo-3184402.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-bharuch-2026":
    "https://images.pexels.com/photos/3184403/pexels-photo-3184403.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Uttarakhand + HP city pages (Batch 14) ──
  "digital-marketing-agency-nainital-2026":
    "https://images.pexels.com/photos/3184464/pexels-photo-3184464.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-haldwani-2026":
    "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-roorkee-2026":
    "https://images.pexels.com/photos/3184466/pexels-photo-3184466.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-rudrapur-2026":
    "https://images.pexels.com/photos/3184467/pexels-photo-3184467.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-mussoorie-2026":
    "https://images.pexels.com/photos/3184468/pexels-photo-3184468.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-almora-2026":
    "https://images.pexels.com/photos/3184469/pexels-photo-3184469.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-dharamsala-2026":
    "https://images.pexels.com/photos/3184470/pexels-photo-3184470.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-kullu-2026":
    "https://images.pexels.com/photos/3184471/pexels-photo-3184471.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-mandi-2026":
    "https://images.pexels.com/photos/3184472/pexels-photo-3184472.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-solan-2026":
    "https://images.pexels.com/photos/3184473/pexels-photo-3184473.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Bihar + Jharkhand city pages (Batch 13) ──
  "digital-marketing-agency-muzaffarpur-2026":
    "https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-bhagalpur-2026":
    "https://images.pexels.com/photos/3184455/pexels-photo-3184455.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-darbhanga-2026":
    "https://images.pexels.com/photos/3184456/pexels-photo-3184456.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-purnia-2026":
    "https://images.pexels.com/photos/3184457/pexels-photo-3184457.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-begusarai-2026":
    "https://images.pexels.com/photos/3184458/pexels-photo-3184458.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-arrah-2026":
    "https://images.pexels.com/photos/3184459/pexels-photo-3184459.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-dhanbad-2026":
    "https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-hazaribagh-2026":
    "https://images.pexels.com/photos/3184461/pexels-photo-3184461.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-deoghar-2026":
    "https://images.pexels.com/photos/3184462/pexels-photo-3184462.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-giridih-2026":
    "https://images.pexels.com/photos/3184463/pexels-photo-3184463.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── West Bengal + Odisha city pages (Batch 12) ──
  "digital-marketing-agency-asansol-2026":
    "https://images.pexels.com/photos/3184444/pexels-photo-3184444.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-siliguri-2026":
    "https://images.pexels.com/photos/3184445/pexels-photo-3184445.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-durgapur-2026":
    "https://images.pexels.com/photos/3184446/pexels-photo-3184446.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-howrah-2026":
    "https://images.pexels.com/photos/3184447/pexels-photo-3184447.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-bhubaneswar-2026":
    "https://images.pexels.com/photos/3184448/pexels-photo-3184448.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-cuttack-2026":
    "https://images.pexels.com/photos/3184449/pexels-photo-3184449.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-rourkela-2026":
    "https://images.pexels.com/photos/3184450/pexels-photo-3184450.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-brahmapur-2026":
    "https://images.pexels.com/photos/3184451/pexels-photo-3184451.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-sambalpur-2026":
    "https://images.pexels.com/photos/3184452/pexels-photo-3184452.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-kharagpur-2026":
    "https://images.pexels.com/photos/3184453/pexels-photo-3184453.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Kerala city pages (Batch 11) ──
  "digital-marketing-agency-kochi-2026":
    "https://images.pexels.com/photos/3184434/pexels-photo-3184434.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-thiruvananthapuram-2026":
    "https://images.pexels.com/photos/3184435/pexels-photo-3184435.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-kozhikode-2026":
    "https://images.pexels.com/photos/3184436/pexels-photo-3184436.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-thrissur-2026":
    "https://images.pexels.com/photos/3184437/pexels-photo-3184437.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-kollam-2026":
    "https://images.pexels.com/photos/3184438/pexels-photo-3184438.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-alappuzha-2026":
    "https://images.pexels.com/photos/3184439/pexels-photo-3184439.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-palakkad-2026":
    "https://images.pexels.com/photos/5527976/pexels-photo-5527976.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-malappuram-2026":
    "https://images.pexels.com/photos/3184441/pexels-photo-3184441.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-kannur-2026":
    "https://images.pexels.com/photos/3184442/pexels-photo-3184442.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-kasaragod-2026":
    "https://images.pexels.com/photos/3184443/pexels-photo-3184443.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Andhra Pradesh + Telangana city pages (Batch 10) ──
  "digital-marketing-agency-visakhapatnam-2026":
    "https://images.pexels.com/photos/3184424/pexels-photo-3184424.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-vijayawada-2026":
    "https://images.pexels.com/photos/3184425/pexels-photo-3184425.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-warangal-2026":
    "https://images.pexels.com/photos/3184426/pexels-photo-3184426.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-guntur-2026":
    "https://images.pexels.com/photos/3184427/pexels-photo-3184427.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-nellore-2026":
    "https://images.pexels.com/photos/3184428/pexels-photo-3184428.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-kurnool-2026":
    "https://images.pexels.com/photos/3184429/pexels-photo-3184429.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-tirupati-2026":
    "https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-karimnagar-2026":
    "https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-rajahmundry-2026":
    "https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-nizamabad-2026":
    "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Tamil Nadu city pages (Batch 9) ──
  "digital-marketing-agency-coimbatore-2026":
    "https://images.pexels.com/photos/3184414/pexels-photo-3184414.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-madurai-2026":
    "https://images.pexels.com/photos/3184415/pexels-photo-3184415.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-salem-2026":
    "https://images.pexels.com/photos/3184416/pexels-photo-3184416.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-trichy-2026":
    "https://images.pexels.com/photos/3184417/pexels-photo-3184417.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-tirunelveli-2026":
    "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-tiruppur-2026":
    "https://images.pexels.com/photos/3184419/pexels-photo-3184419.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-erode-2026":
    "https://images.pexels.com/photos/3184420/pexels-photo-3184420.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-vellore-2026":
    "https://images.pexels.com/photos/3184421/pexels-photo-3184421.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-thanjavur-2026":
    "https://images.pexels.com/photos/3184422/pexels-photo-3184422.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-hosur-2026":
    "https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Karnataka city pages (Batch 8) ──
  "digital-marketing-agency-mysore-2026":
    "https://images.pexels.com/photos/3184404/pexels-photo-3184404.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-hubli-2026":
    "https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-dharwad-2026":
    "https://images.pexels.com/photos/3184406/pexels-photo-3184406.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-mangalore-2026":
    "https://images.pexels.com/photos/3184407/pexels-photo-3184407.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-belgaum-2026":
    "https://images.pexels.com/photos/3184408/pexels-photo-3184408.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-davangere-2026":
    "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-bellary-2026":
    "https://images.pexels.com/photos/3184410/pexels-photo-3184410.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-shimoga-2026":
    "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-tumkur-2026":
    "https://images.pexels.com/photos/3184412/pexels-photo-3184412.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-udupi-2026":
    "https://images.pexels.com/photos/3184413/pexels-photo-3184413.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Maharashtra city pages (Batch 6) ──
  "digital-marketing-agency-nagpur-2026":
    "https://images.pexels.com/photos/3184384/pexels-photo-3184384.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-nashik-2026":
    "https://images.pexels.com/photos/3184385/pexels-photo-3184385.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-aurangabad-2026":
    "https://images.pexels.com/photos/3184386/pexels-photo-3184386.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-solapur-2026":
    "https://images.pexels.com/photos/3184387/pexels-photo-3184387.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-amravati-2026":
    "https://images.pexels.com/photos/3184388/pexels-photo-3184388.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-kolhapur-2026":
    "https://images.pexels.com/photos/3184389/pexels-photo-3184389.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-akola-2026":
    "https://images.pexels.com/photos/3184390/pexels-photo-3184390.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-dhule-2026":
    "https://images.pexels.com/photos/3184391/pexels-photo-3184391.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-jalgaon-2026":
    "https://images.pexels.com/photos/3184392/pexels-photo-3184392.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-navi-mumbai-2026":
    "https://images.pexels.com/photos/3184393/pexels-photo-3184393.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Madhya Pradesh city pages (Batch 5) ──
  "digital-marketing-agency-bhopal-2026":
    "https://images.pexels.com/photos/3184374/pexels-photo-3184374.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-indore-2026":
    "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-jabalpur-2026":
    "https://images.pexels.com/photos/3184376/pexels-photo-3184376.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-gwalior-2026":
    "https://images.pexels.com/photos/3184377/pexels-photo-3184377.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-ujjain-2026":
    "https://images.pexels.com/photos/3184378/pexels-photo-3184378.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-sagar-2026":
    "https://images.pexels.com/photos/3184379/pexels-photo-3184379.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-ratlam-2026":
    "https://images.pexels.com/photos/3184380/pexels-photo-3184380.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-rewa-2026":
    "https://images.pexels.com/photos/3184381/pexels-photo-3184381.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-guna-2026":
    "https://images.pexels.com/photos/3184382/pexels-photo-3184382.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-shivpuri-2026":
    "https://images.pexels.com/photos/3184383/pexels-photo-3184383.jpeg?auto=compress&cs=tinysrgb&w=800",

  "ai-automation-agency-gurugram-2026":
    "https://images.pexels.com/photos/3184343/pexels-photo-3184343.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Uttarakhand location pages ──
  // Mountain city business team: Dehradun digital marketing
  "digital-marketing-agency-dehradun-2026":
    "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Tourism business planning: Haridwar digital marketing
  "digital-marketing-agency-haridwar-2026":
    "https://images.pexels.com/photos/3182781/pexels-photo-3182781.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Yoga retreat and wellness marketing: Rishikesh digital marketing
  "digital-marketing-agency-rishikesh-2026":
    "https://images.pexels.com/photos/3182815/pexels-photo-3182815.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── Himachal Pradesh location pages ──
  // Hill station hotel marketing: Shimla digital marketing
  "digital-marketing-agency-shimla-2026":
    "https://images.pexels.com/photos/3760050/pexels-photo-3760050.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Mountain tourism and adventure marketing: Manali digital marketing
  "digital-marketing-agency-manali-2026":
    "https://images.pexels.com/photos/3760058/pexels-photo-3760058.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── India tourism marketing (all destinations) ──
  // Travel and tourism marketing across India
  "tourism-digital-marketing-india-2026":
    "https://images.pexels.com/photos/1134166/pexels-photo-1134166.jpeg?auto=compress&cs=tinysrgb&w=800",

  // ── AI series 2026 (global focus) ──
  // Team reviewing automated marketing workflow on laptop
  "ai-marketing-automation-small-business-2026":
    "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Sales team reviewing AI-generated lead pipeline on screen
  "ai-lead-generation-tools-2026":
    "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Headset with AI voice waveform on screen - AI voice agents
  "ai-voice-agents-customer-support-2026":
    "https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop writing blog content with AI - content services vs DIY
  "ai-content-writing-services-vs-diy-tools-2026":
    "https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=800",
  // SEO ranking dashboard with keyword data - AI SEO tools
  "best-ai-seo-tools-2026":
    "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop screen with AI email composer - AI email writing tools
  "ai-email-writing-tools-2026":
    "https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Smartphone showing WhatsApp chatbot conversation - AI WhatsApp chatbot
  "ai-whatsapp-chatbot-setup-2026":
    "https://images.pexels.com/photos/4498152/pexels-photo-4498152.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Customer service agent with headset at laptop - AI customer service tools
  "ai-customer-service-tools-2026":
    "https://images.pexels.com/photos/5439155/pexels-photo-5439155.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Sales team reviewing AI-powered pipeline forecasts - sales automation
  "ai-sales-automation-tools-2026":
    "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop and calculator on desk - AI cost small business
  "ai-cost-small-business-2026":
    "https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop screen showing Claude AI with custom skill instructions
  "claude-skills-feature-guide-2026":
    "https://images.pexels.com/photos/8438923/pexels-photo-8438923.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer building custom AI agent at multiple screens - Claude Agent SDK
  "claude-agent-sdk-guide-2026":
    "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop screen showing Claude AI with memory list visible
  "claude-memory-feature-guide-2026":
    "https://images.pexels.com/photos/8438932/pexels-photo-8438932.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Terminal showing automated commands triggered by Claude Code events
  "claude-code-hooks-guide-2026":
    "https://images.pexels.com/photos/4974914/pexels-photo-4974914.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer at laptop reviewing token cost savings - prompt caching Claude API
  "prompt-caching-claude-api-2026":
    "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Server racks processing large volumes of async AI requests - Claude Batch API
  "claude-batch-api-guide-2026":
    "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Futuristic robot representing autonomous AI agent - AI agents vs chatbots
  "ai-agents-vs-chatbots-2026":
    "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Researcher with documents and AI data - RAG vs fine-tuning
  "rag-vs-fine-tuning-2026":
    "https://images.pexels.com/photos/6153354/pexels-photo-6153354.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer coding on multiple screens - open source AI models Llama Mistral DeepSeek
  "open-source-ai-models-llama-mistral-deepseek-2026":
    "https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI system with glowing nodes processing multiple data types - multimodal AI
  "multimodal-ai-guide-2026":
    "https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Developer on multiple screens using Google AI products - Google AI 2026 guide
  "google-ai-complete-guide-2026":
    "https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800",
  // ── India metro city pages ──
  "digital-marketing-agency-mumbai-2026":
    "https://images.pexels.com/photos/3184294/pexels-photo-3184294.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-bangalore-2026":
    "https://images.pexels.com/photos/3184297/pexels-photo-3184297.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-pune-2026":
    "https://images.pexels.com/photos/3184300/pexels-photo-3184300.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-hyderabad-2026":
    "https://images.pexels.com/photos/3184303/pexels-photo-3184303.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-chennai-2026":
    "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-kolkata-2026":
    "https://images.pexels.com/photos/3184309/pexels-photo-3184309.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-jaipur-2026":
    "https://images.pexels.com/photos/3184312/pexels-photo-3184312.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-chandigarh-2026":
    "https://images.pexels.com/photos/3184315/pexels-photo-3184315.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-ahmedabad-2026":
    "https://images.pexels.com/photos/3184318/pexels-photo-3184318.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-amritsar-2026":
    "https://images.pexels.com/photos/3184321/pexels-photo-3184321.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI technology abstract - Google I/O 2026 AI launches
  "google-io-2026-ai-launches-gemini":
    "https://images.pexels.com/photos/8386450/pexels-photo-8386450.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Robot arm / autonomous AI worker - AI agents explained
  "ai-agents-explained-2026":
    "https://images.pexels.com/photos/9786234/pexels-photo-9786234.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Person describing app on laptop - vibe coding no code AI
  "vibe-coding-no-code-ai-apps-2026":
    "https://images.pexels.com/photos/5473258/pexels-photo-5473258.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Person sleeping with wearable device - AI sleep analysis
  "ai-sleep-analysis-wearables-2026":
    "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Abstract data generation / AI training data - synthetic data
  "synthetic-data-ai-training-2026":
    "https://images.pexels.com/photos/8438956/pexels-photo-8438956.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Call center headset / voice waveform - AI voice cloning
  "ai-voice-cloning-customer-service-2026":
    "https://images.pexels.com/photos/7679822/pexels-photo-7679822.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Hacker / dark cyber security - prompt injection attacks
  "prompt-injection-attacks-guide-2026":
    "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Indian farmer with smartphone in field - AI agriculture India
  "ai-agriculture-india-2026":
    "https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=800",
  // City/factory digital blueprint - digital twins AI
  "digital-twins-ai-guide-2026":
    "https://images.pexels.com/photos/3862131/pexels-photo-3862131.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Brain / memory concept - AI memory ChatGPT Claude
  "ai-memory-chatgpt-claude-2026":
    "https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Smartphone chip close-up - multimodal AI on device
  "multimodal-ai-on-device-2026":
    "https://images.pexels.com/photos/9649205/pexels-photo-9649205.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-hallucinations-why-ai-lies-2026":
    "https://images.pexels.com/photos/3761553/pexels-photo-3761553.jpeg?auto=compress&cs=tinysrgb&w=800",
  "shadow-ai-employees-chatgpt-work-2026":
    "https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-slop-fake-internet-content-2026":
    "https://images.pexels.com/photos/16094041/pexels-photo-16094041.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-emergent-behavior-guide-2026":
    "https://images.pexels.com/photos/8386421/pexels-photo-8386421.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-tokens-explained-2026":
    "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-job-losses-2026":
    "https://images.pexels.com/photos/3760790/pexels-photo-3760790.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-meeting-bots-zoom-otter-2026":
    "https://images.pexels.com/photos/4974912/pexels-photo-4974912.jpeg?auto=compress&cs=tinysrgb&w=800",
  "agentic-commerce-ai-shopping-2026":
    "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-cfo-small-business-accounting-2026":
    "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800",
  "micro-saas-ai-solo-builder-2026":
    "https://images.pexels.com/photos/3182810/pexels-photo-3182810.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-cancer-detection-radiology-2026":
    "https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-therapist-mental-health-apps-2026":
    "https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-drug-discovery-medicine-2026":
    "https://images.pexels.com/photos/8940471/pexels-photo-8940471.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-nutrition-coach-food-camera-2026":
    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800",
  "brain-computer-interface-neuralink-2026":
    "https://images.pexels.com/photos/17483868/pexels-photo-17483868.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-election-manipulation-deepfakes-2026":
    "https://images.pexels.com/photos/1550337/pexels-photo-1550337.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-in-indian-courts-2026":
    "https://images.pexels.com/photos/5669604/pexels-photo-5669604.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-religious-leaders-temples-2026":
    "https://images.pexels.com/photos/6673989/pexels-photo-6673989.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-bias-discrimination-guide-2026":
    "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-climate-energy-water-cost-2026":
    "https://images.pexels.com/photos/2559941/pexels-photo-2559941.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-music-ghostwriters-2026":
    "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-fashion-design-algorithms-2026":
    "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-dubbing-hollywood-voice-2026":
    "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-photography-real-vs-generated-2026":
    "https://images.pexels.com/photos/1983037/pexels-photo-1983037.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-scam-calls-voice-cloning-2026":
    "https://images.pexels.com/photos/4114787/pexels-photo-4114787.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ai-behavioral-fingerprinting-2026":
    "https://images.pexels.com/photos/5701202/pexels-photo-5701202.jpeg?auto=compress&cs=tinysrgb&w=800",
  "jailbreaking-ai-safety-bypass-2026":
    "https://images.pexels.com/photos/8386463/pexels-photo-8386463.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI heart attack prediction - cardiac monitoring screen
  "ai-heart-attack-prediction-2026":
    "https://images.pexels.com/photos/4386340/pexels-photo-4386340.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI pathology - lab microscope blood analysis
  "ai-pathology-blood-report-analysis-2026":
    "https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI in ICU - critical care hospital monitoring
  "ai-icu-monitoring-critical-patients-2026":
    "https://images.pexels.com/photos/2324837/pexels-photo-2324837.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI robotic surgery - robotic arms in operating theatre
  "ai-robotic-surgery-guide-2026":
    "https://images.pexels.com/photos/4225920/pexels-photo-4225920.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI mental health voice - person speaking for depression detection
  "ai-mental-health-voice-depression-2026":
    "https://images.pexels.com/photos/3808803/pexels-photo-3808803.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI triage system - busy emergency department
  "ai-triage-system-emergency-medicine-2026":
    "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI infection control - hospital clean room prevention
  "ai-infection-control-hospital-acquired-2026":
    "https://images.pexels.com/photos/3993212/pexels-photo-3993212.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI nurse assistant - nurse with documentation tablet
  "ai-nurse-assistant-documentation-2026":
    "https://images.pexels.com/photos/6129049/pexels-photo-6129049.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI blood bank management - blood bags in storage
  "ai-blood-bank-management-2026":
    "https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI autonomous drones - military drone in flight
  "ai-autonomous-drones-weapons-guide-2026":
    "https://images.pexels.com/photos/4709285/pexels-photo-4709285.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI cyber warfare - dark code hacking
  "ai-cyber-warfare-nations-hacking-2026":
    "https://images.pexels.com/photos/270700/pexels-photo-270700.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI border surveillance - smart fence cameras
  "ai-border-surveillance-india-smart-fence-2026":
    "https://images.pexels.com/photos/3779760/pexels-photo-3779760.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI submarine detection - deep ocean water
  "ai-submarine-detection-guide-2026":
    "https://images.pexels.com/photos/417142/pexels-photo-417142.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI crop disease detection - diseased leaf closeup
  "ai-crop-disease-detection-farmers-2026":
    "https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI irrigation management - drip irrigation in field
  "ai-irrigation-management-smart-farming-2026":
    "https://images.pexels.com/photos/1084542/pexels-photo-1084542.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI mandi price predictor - vegetable market
  "ai-mandi-price-predictor-farmers-2026":
    "https://images.pexels.com/photos/1300357/pexels-photo-1300357.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI precision farming drone - drone over crop field
  "ai-precision-farming-drones-pesticides-2026":
    "https://images.pexels.com/photos/2132126/pexels-photo-2132126.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI fisheries management - fishing boats ocean
  "ai-fisheries-management-fish-prediction-2026":
    "https://images.pexels.com/photos/1482528/pexels-photo-1482528.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI cold chain management - food storage facility
  "ai-cold-chain-management-food-wastage-2026":
    "https://images.pexels.com/photos/3735194/pexels-photo-3735194.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI demand forecasting - retail warehouse inventory
  "ai-demand-forecasting-retail-india-2026":
    "https://images.pexels.com/photos/3735171/pexels-photo-3735171.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI visual search - person using phone to shop
  "ai-visual-search-shopping-2026":
    "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI dynamic pricing - price tags retail
  "ai-dynamic-pricing-retail-2026":
    "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI customer emotion detection - retail store shopper
  "ai-customer-emotion-detection-retail-2026":
    "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI return fraud detection - packages ecommerce returns
  "ai-return-fraud-detection-ecommerce-2026":
    "https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI real estate chatbot - modern residential building
  "ai-real-estate-chatbot-property-2026":
    "https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI KYC - person using financial app on phone
  "ai-kyc-bank-account-verification-2026":
    "https://images.pexels.com/photos/4386346/pexels-photo-4386346.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI chatbot CRM automation - business team with tech
  "ai-chatbot-crm-automation-2026":
    "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI grading system - teacher classroom
  "ai-grading-system-teachers-2026":
    "https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI scriptwriting Bollywood - cinema seats
  "ai-scriptwriting-bollywood-2026":
    "https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI personal finance manager - analytics dashboard
  "ai-personal-finance-manager-2026":
    "https://images.pexels.com/photos/534229/pexels-photo-534229.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI insurance claims - documents and professional review
  "ai-insurance-claims-automation-2026":
    "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI scholarship finder - students studying
  "ai-scholarship-finder-students-2026":
    "https://images.pexels.com/photos/5905440/pexels-photo-5905440.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI news anchors - newsroom media
  "ai-news-anchors-synthetic-journalists-2026":
    "https://images.pexels.com/photos/3760269/pexels-photo-3760269.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI warehouse robots - logistics warehouse
  "ai-warehouse-robots-logistics-2026":
    "https://images.pexels.com/photos/236722/pexels-photo-236722.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI phishing detection - email cybersecurity
  "ai-phishing-detection-email-security-2026":
    "https://images.pexels.com/photos/5474298/pexels-photo-5474298.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI in Aadhaar - biometric verification phone
  "ai-aadhaar-biometric-fraud-detection-2026":
    "https://images.pexels.com/photos/3943727/pexels-photo-3943727.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI adaptive learning - student personalised study
  "ai-adaptive-learning-personalized-curriculum-2026":
    "https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI smart home brain - smart home technology
  "ai-smart-home-brain-automation-2026":
    "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI mortgage underwriting - house/property loan
  "ai-mortgage-underwriting-home-loan-2026":
    "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI sports coaching - cricket/athlete training
  "ai-sports-coaching-india-athletes-2026":
    "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI quality control manufacturing - factory inspection
  "ai-quality-control-manufacturing-2026":
    "https://images.pexels.com/photos/3825573/pexels-photo-3825573.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI legal aid - legal documents/justice
  "ai-legal-aid-poor-india-2026":
    "https://images.pexels.com/photos/5673521/pexels-photo-5673521.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI loan recovery - banking/financial recovery
  "ai-loan-recovery-default-prediction-2026":
    "https://images.pexels.com/photos/3943732/pexels-photo-3943732.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI campus security - school/college building
  "ai-campus-security-facial-recognition-2026":
    "https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI airports DigiYatra - airport terminal
  "ai-facial-recognition-indian-airports-2026":
    "https://images.pexels.com/photos/1753389/pexels-photo-1753389.jpeg?auto=compress&cs=tinysrgb&w=800",
  // AI urban planning smart cities - city skyline
  "ai-urban-planning-smart-cities-india-2026":
    "https://images.pexels.com/photos/374074/pexels-photo-374074.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Coins and calculator on desk - digital marketing cost India
  "digital-marketing-cost-india-2026":
    "https://images.pexels.com/photos/210990/pexels-photo-210990.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Diverse team collaborating on digital marketing strategies - choose agency Gurugram
  "choose-digital-marketing-agency-gurugram-2026":
    "https://images.pexels.com/photos/6476260/pexels-photo-6476260.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Search bar and ads comparison on screen - SEO vs Google Ads
  "seo-vs-google-ads-which-is-better-2026":
    "https://images.pexels.com/photos/106344/pexels-photo-106344.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Upward growth chart - how long SEO takes results India
  "how-long-seo-takes-results-india-2026":
    "https://images.pexels.com/photos/735911/pexels-photo-735911.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Hands analyzing marketing data on laptop - what to expect 90 days
  "what-to-expect-digital-marketing-agency-90-days":
    "https://images.pexels.com/photos/7651801/pexels-photo-7651801.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Google and Meta ads platforms on laptop - Google Ads vs Meta Ads India
  "google-ads-vs-meta-ads-india-2026":
    "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Small business owner using AI tools on phone - AI automation SMB India
  "ai-automation-small-business-india-2026":
    "https://images.pexels.com/photos/8386429/pexels-photo-8386429.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Shopify store dashboard with AI integration - Shopify Claude AI connector
  "shopify-claude-ai-connector-2026":
    "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Three AI model boxes on screen - which Claude model uses fewer tokens
  "which-claude-model-uses-less-tokens-2026":
    "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Team working on outsourcing strategy - outsource digital marketing India
  "outsource-digital-marketing-india-2026":
    "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Laptop showing website design - cost guide India
  "website-redesign-cost-india-2026":
    "https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Analytics dashboard on laptop - Google Ads budget guide India
  "google-ads-budget-guide-india-2026":
    "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Business team in meeting - B2B lead generation India
  "b2b-lead-generation-india-2026":
    "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Doctor using laptop - digital marketing for clinics India
  "digital-marketing-for-clinics-india":
    "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800",
  "top-digital-marketing-agencies-gurugram-2026":
    "https://images.pexels.com/photos/5799538/pexels-photo-5799538.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-ludhiana-2026":
    "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-jalandhar-2026":
    "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-patiala-2026":
    "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-bathinda-2026":
    "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-mohali-2026":
    "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-pathankot-2026":
    "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-hisar-2026":
    "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-rohtak-2026":
    "https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-panipat-2026":
    "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800",
  "digital-marketing-agency-karnal-2026":
    "https://images.pexels.com/photos/3182814/pexels-photo-3182814.jpeg?auto=compress&cs=tinysrgb&w=800",
  "ga4-alternatives-mixpanel-best-analytics-tools-2026":
    "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
  "seo-services-india-pricing-guide-2026":
    "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=800",
  "google-ads-agency-india-how-to-choose-2026":
    "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
  "website-development-company-india-cost-timeline-2026":
    "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800",
  "social-media-marketing-services-india-2026":
    "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800",
  "email-marketing-automation-services-india-2026":
    "https://images.pexels.com/photos/3153201/pexels-photo-3153201.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Sri Ganganagar city landing page hero
  "digital-marketing-agency-sri-ganganagar-2026":
    "https://images.pexels.com/photos/20445181/pexels-photo-20445181.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Hanumangarh city landing page hero
  "digital-marketing-agency-hanumangarh-2026":
    "https://images.pexels.com/photos/32859146/pexels-photo-32859146.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Nagaur city landing page hero
  "digital-marketing-agency-nagaur-2026":
    "https://images.pexels.com/photos/32913713/pexels-photo-32913713.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Jhunjhunu city landing page hero
  "digital-marketing-agency-jhunjhunu-2026":
    "https://images.pexels.com/photos/32485754/pexels-photo-32485754.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Churu city landing page hero
  "digital-marketing-agency-churu-2026":
    "https://images.pexels.com/photos/36818394/pexels-photo-36818394.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Baran city landing page hero
  "digital-marketing-agency-baran-2026":
    "https://images.pexels.com/photos/20285204/pexels-photo-20285204.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Dholpur city landing page hero
  "digital-marketing-agency-dholpur-2026":
    "https://images.pexels.com/photos/36966878/pexels-photo-36966878.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Karauli city landing page hero
  "digital-marketing-agency-karauli-2026":
    "https://images.pexels.com/photos/35794871/pexels-photo-35794871.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Sawai Madhopur city landing page hero
  "digital-marketing-agency-sawai-madhopur-2026":
    "https://images.pexels.com/photos/27960753/pexels-photo-27960753.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Bundi city landing page hero
  "digital-marketing-agency-bundi-2026":
    "https://images.pexels.com/photos/29097522/pexels-photo-29097522.jpeg?auto=compress&cs=tinysrgb&w=800",
};

const DEFAULT_COVER =
  "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800";

function getCover(slug: string): string {
  return coverImages[slug] ?? DEFAULT_COVER;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/* ── Brand tokens (aligned with main site) ── */
const C = {
  dark: "#0e1325",
  orange: "#385df7",
  orangeHover: "#273fdb",
  cream: "#f3f5fb",
  body: "#1e293b",
  muted: "#64748b",
  border: "#e2e8f0",
  cardBg: "#ffffff",
  orangeBadgeBg: "rgba(56,93,247,0.08)",
} as const;

const fontMono = "'DM Mono', 'Courier New', monospace";
const fontSerif = "'Sora', system-ui, sans-serif";
const fontSans = "'Manrope', system-ui, sans-serif";

/* ── Shared sub-components ── */

function CategoryBadge({
  label,
  size = "md",
  onClick,
}: {
  label: string;
  size?: "sm" | "md";
  onClick?: (cat: string) => void;
}) {
  return (
    <span
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          e.stopPropagation();
          onClick(label.startsWith("AI &") ? "AI" : label);
        }
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          const el = e.currentTarget;
          el.style.background = C.orange;
          el.style.color = "#fff";
          el.style.cursor = "pointer";
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          const el = e.currentTarget;
          el.style.background = C.orangeBadgeBg;
          el.style.color = C.orange;
        }
      }}
      style={{
        fontFamily: fontMono,
        fontSize: size === "sm" ? 9 : 10,
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        background: C.orangeBadgeBg,
        color: C.orange,
        borderRadius: 999,
        padding: size === "sm" ? "2px 8px" : "3px 10px",
        display: "inline-block",
        lineHeight: 1.6,
        transition: "background 0.15s, color 0.15s",
        cursor: onClick ? "pointer" : "default",
      }}
    >
      {label}
    </span>
  );
}

function formatViewCount(n: number): string {
  if (n < 1000) return String(n);
  if (n < 10000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  if (n < 1000000) return Math.round(n / 1000) + "K";
  return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
}

function PostMeta({ date, readTime, showAuthor = true, viewCount }: { date: string; readTime: string; showAuthor?: boolean; viewCount?: number }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        fontSize: 11,
        color: C.muted,
        fontFamily: fontMono,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      {showAuthor && <span>By Mayank Kumar Prajapati</span>}
      {showAuthor && <span style={{ opacity: 0.4 }}>·</span>}
      <span>{formatDate(date)}</span>
      <span style={{ opacity: 0.4 }}>·</span>
      <span>{readTime}</span>
      {viewCount !== undefined && viewCount > 0 && (
        <>
          <span style={{ opacity: 0.4 }}>·</span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              padding: "2px 8px",
              borderRadius: 999,
              background: "rgba(212,130,10,0.12)",
              border: "1px solid rgba(212,130,10,0.28)",
              color: "#b86e08",
            }}
            aria-label={`${viewCount} reads`}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span><strong style={{ fontWeight: 600 }}>{formatViewCount(viewCount)}</strong> reads</span>
          </span>
        </>
      )}
    </div>
  );
}

/* Latest Post: large card */
function LatestPostCard({ post, onCategoryClick, viewCount }: { post: BlogPost; onCategoryClick: (cat: string) => void; viewCount?: number }) {
  return (
    <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none", display: "block" }}>
      <article
        style={{
          background: C.cardBg,
          borderRadius: 14,
          overflow: "hidden",
          border: `1px solid ${C.border}`,
          boxShadow: "0 2px 16px rgba(26,18,8,0.08)",
          transition: "transform 0.2s, box-shadow 0.2s",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 28px rgba(26,18,8,0.13)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 16px rgba(26,18,8,0.08)";
        }}
      >
        <div style={{ position: "relative", width: "100%", height: 240 }}>
          <Image
            src={getCover(post.slug)}
            alt={`${post.title}: Mayank Digital Lab`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
        <div style={{ padding: "22px 24px 26px", flex: 1, display: "flex", flexDirection: "column" }}>
          <CategoryBadge label={post.category} onClick={onCategoryClick} />
          <h2
            style={{
              fontFamily: fontSerif,
              fontSize: "clamp(1.05rem,2vw,1.25rem)",
              fontWeight: 700,
              color: C.dark,
              margin: "10px 0 8px",
              lineHeight: 1.35,
            }}
          >
            {post.title}
          </h2>
          <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.72, margin: "0 0 16px", flex: 1 }}>
            {post.description}
          </p>
          <PostMeta date={post.date} readTime={post.readTime} viewCount={viewCount} />
        </div>
      </article>
    </Link>
  );
}

/* Editor's Pick small card */
function PickCard({ post, onCategoryClick, viewCount }: { post: BlogPost; onCategoryClick: (cat: string) => void; viewCount?: number }) {
  return (
    <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
      <article
        style={{
          background: C.cardBg,
          borderRadius: 10,
          overflow: "hidden",
          border: `1px solid ${C.border}`,
          boxShadow: "0 1px 8px rgba(26,18,8,0.06)",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          transition: "transform 0.15s, box-shadow 0.15s",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(26,18,8,0.12)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 8px rgba(26,18,8,0.06)";
        }}
      >
        <div style={{ position: "relative", width: "100%", height: 116 }}>
          <Image
            src={getCover(post.slug)}
            alt={`${post.title}: Mayank Digital Lab`}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />
        </div>
        <div style={{ padding: "12px 14px 14px", flex: 1, display: "flex", flexDirection: "column" }}>
          <CategoryBadge label={post.category} size="sm" onClick={onCategoryClick} />
          <h3
            style={{
              fontFamily: fontSerif,
              fontSize: "0.82rem",
              fontWeight: 700,
              color: C.dark,
              margin: "7px 0 6px",
              lineHeight: 1.42,
              flex: 1,
            }}
          >
            {post.title}
          </h3>
          <p style={{ fontSize: 10, color: C.muted, fontFamily: fontMono, margin: 0, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span>{formatDate(post.date)}</span>
            {viewCount !== undefined && viewCount > 0 && (
              <>
                <span style={{ opacity: 0.4 }}>·</span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 3,
                    padding: "1px 6px",
                    borderRadius: 999,
                    background: "rgba(212,130,10,0.12)",
                    border: "1px solid rgba(212,130,10,0.28)",
                    color: "#b86e08",
                  }}
                  aria-label={`${viewCount} reads`}
                >
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span><strong style={{ fontWeight: 600 }}>{formatViewCount(viewCount)}</strong> reads</span>
                </span>
              </>
            )}
          </p>
        </div>
      </article>
    </Link>
  );
}

/* Grid post card */
function GridCard({ post, onCategoryClick, viewCount }: { post: BlogPost; onCategoryClick: (cat: string) => void; viewCount?: number }) {
  return (
    <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
      <article
        style={{
          background: C.cardBg,
          borderRadius: 12,
          overflow: "hidden",
          border: `1px solid ${C.border}`,
          boxShadow: "0 2px 10px rgba(26,18,8,0.06)",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(26,18,8,0.12)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 10px rgba(26,18,8,0.06)";
        }}
      >
        <div style={{ position: "relative", width: "100%", height: 168 }}>
          <Image
            src={getCover(post.slug)}
            alt={`${post.title}: Mayank Digital Lab`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
        <div style={{ padding: "16px 18px 20px", flex: 1, display: "flex", flexDirection: "column" }}>
          <CategoryBadge label={post.category} onClick={onCategoryClick} />
          <h3
            style={{
              fontFamily: fontSerif,
              fontSize: "0.95rem",
              fontWeight: 700,
              color: C.dark,
              margin: "9px 0 7px",
              lineHeight: 1.4,
              flex: 1,
            }}
          >
            {post.title}
          </h3>
          <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.65, margin: "0 0 14px" }}>
            {post.description.length > 105 ? post.description.slice(0, 105) + "…" : post.description}
          </p>
          <PostMeta date={post.date} readTime={post.readTime} showAuthor={false} viewCount={viewCount} />
        </div>
      </article>
    </Link>
  );
}

/* Newsletter banner */
function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "duplicate">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSignUp() {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.status === 409) { setStatus("duplicate"); return; }
      if (!res.ok) { setStatus("error"); setErrorMsg("Something went wrong. Please try again."); return; }
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  return (
    <div
      className="blog-newsletter"
      style={{
        background: C.dark,
        borderRadius: 14,
        padding: "36px 32px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
        margin: "48px 0",
      }}
    >
      <div style={{ flex: "1 1 280px" }}>
        <p
          style={{
            fontFamily: fontMono,
            fontSize: 10,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: C.orange,
            margin: "0 0 6px",
          }}
        >
          Stay Updated
        </p>
        <h2
          style={{
            fontFamily: fontSerif,
            fontSize: "clamp(1.1rem,2.5vw,1.5rem)",
            fontWeight: 700,
            color: C.cream,
            margin: "0 0 6px",
          }}
        >
          Keep up to date with digital marketing!
        </h2>
        <p style={{ fontSize: 13, color: "#b5a89a", margin: 0, lineHeight: 1.65 }}>
          Our newsletter covers the latest posts and news in AI, SEO &amp; automation.
        </p>
      </div>
      <div style={{ flex: "1 1 auto" }}>
        {status === "success" ? (
          <p style={{ color: "#86efac", fontSize: 13, fontFamily: fontSans, margin: 0 }}>
            ✅ You&apos;re subscribed! Check your inbox soon.
          </p>
        ) : status === "duplicate" ? (
          <p style={{ color: "#fcd34d", fontSize: 13, fontFamily: fontSans, margin: 0 }}>
            You&apos;re already subscribed.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
                onKeyDown={(e) => e.key === "Enter" && handleSignUp()}
                style={{
                  padding: "10px 16px",
                  borderRadius: 8,
                  border: "1px solid rgba(255,255,255,0.15)",
                  background: "rgba(255,255,255,0.08)",
                  color: C.cream,
                  fontSize: 13,
                  outline: "none",
                  width: "100%",
                  fontFamily: fontSans,
                  boxSizing: "border-box",
                }}
              />
              <button
                type="button"
                onClick={handleSignUp}
                disabled={status === "loading"}
                style={{
                  background: C.orange,
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "10px 22px",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: status === "loading" ? "not-allowed" : "pointer",
                  fontFamily: fontSans,
                  width: "100%",
                  opacity: status === "loading" ? 0.7 : 1,
                }}
              >
                {status === "loading" ? "Subscribing…" : "Sign up →"}
              </button>
            </div>
            {status === "error" && (
              <p style={{ color: "#fca5a5", fontSize: 12, margin: 0, fontFamily: fontSans }}>
                {errorMsg}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main component ── */
const PAGE_SIZE = 12;

export function BlogClient({ initialBlogPosts }: BlogClientProps) {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get("q") ?? "");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isDesktop, setIsDesktop] = useState(false);
  const [viewCounts, setViewCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const slugs = initialBlogPosts.map((p) => p.slug);
    if (slugs.length === 0) return;
    fetch(`/api/views`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({ slugs }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && data && typeof data.counts === "object") {
          setViewCounts(data.counts as Record<string, number>);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [initialBlogPosts]);

  // Sidebar quick-contact form
  const [sidebarForm, setSidebarForm] = useState({ firstName: "", lastName: "", phone: "", message: "" });
  const [sidebarStatus, setSidebarStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  // Sidebar newsletter
  const [sidebarNLEmail, setSidebarNLEmail] = useState("");
  const [sidebarNLStatus, setSidebarNLStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  async function handleSidebarSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSidebarStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: `${sidebarForm.firstName} ${sidebarForm.lastName}`.trim() || "Blog Visitor",
          businessName: "Quick Contact (Blog Sidebar)",
          email: "blog-form@noreply.com",
          phone: sidebarForm.phone,
          budget: "To be discussed",
          message: sidebarForm.message,
        }),
      });
      setSidebarStatus(res.ok ? "ok" : "err");
      if (res.ok) setSidebarForm({ firstName: "", lastName: "", phone: "", message: "" });
    } catch {
      setSidebarStatus("err");
    }
  }

  async function handleSidebarNewsletter(e: React.FormEvent) {
    e.preventDefault();
    setSidebarNLStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: sidebarNLEmail }),
      });
      setSidebarNLStatus(res.ok ? "ok" : "err");
      if (res.ok) setSidebarNLEmail("");
    } catch {
      setSidebarNLStatus("err");
    }
  }

  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    setSearchTerm(q);
  }, [searchParams]);

  const categories = useMemo(() => {
    const normalized = initialBlogPosts.map((p) =>
      p.category.startsWith("AI &") ? "AI" : p.category
    );
    return ["All", ...Array.from(new Set(normalized)).sort()];
  }, [initialBlogPosts]);

  const filteredPosts = useMemo(() => {
    let posts =
      activeCategory === "All"
        ? initialBlogPosts
        : initialBlogPosts.filter((p) =>
            activeCategory === "AI"
              ? p.category === "AI" || p.category.startsWith("AI &")
              : p.category === activeCategory
          );
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return posts;
  }, [activeCategory, initialBlogPosts, searchTerm]);

  const sortedPosts = useMemo(
    () =>
      [...filteredPosts].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      ),
    [filteredPosts]
  );

  const isDefaultView = activeCategory === "All" && !searchTerm.trim();
  const latestPost = isDefaultView ? sortedPosts[0] ?? null : null;
  const editorsPicks = isDefaultView ? sortedPosts.slice(1, 5) : [];
  const gridPosts = isDefaultView ? sortedPosts.slice(5) : sortedPosts;
  const visibleGridPosts = gridPosts.slice(0, visibleCount);
  const hasMore = visibleCount < gridPosts.length;

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, searchTerm]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    url: `${siteConfig.domain}/blog`,
    name: "Mayank Digital Lab Blog",
    description:
      "Expert articles on AI automation, MCP integrations, B2B growth, SEO, and digital marketing.",
    blogPost: initialBlogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      articleSection: post.category,
      url: `${siteConfig.domain}/blog/${post.slug}`,
      datePublished: post.date,
      author: { "@type": "Person", name: "Mayank Kumar Prajapati", url: "https://www.mayankdigitallabs.in/about" },
    })),
  };

  return (
    <div style={{ background: C.cream, minHeight: "100vh", fontFamily: fontSans }}>
      {/* DM Mono for meta labels - Sora/Manrope loaded by root layout */}
      <style
        dangerouslySetInnerHTML={{
          __html: `@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap');`,
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ── HERO HEADER ── */}
      <div className="blog-hero" style={{ background: C.dark, padding: "52px 24px 44px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: fontMono,
              fontSize: 11,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: C.orange,
              margin: "0 0 10px",
            }}
          >
            MAYANK DIGITAL LAB
          </p>
          <h1
            style={{
              fontFamily: fontSerif,
              fontSize: "clamp(1.8rem,4vw,2.8rem)",
              fontWeight: 700,
              color: C.cream,
              margin: "0 0 10px",
              lineHeight: 1.18,
            }}
          >
            Mayank Digital Lab Blog
          </h1>
          <p style={{ color: "#b5a89a", fontSize: 15, margin: 0, maxWidth: 480, lineHeight: 1.68 }}>
            Expert tips on AI automation, SEO, cloud security, and digital growth strategies worldwide.
          </p>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="blog-content" style={{ maxWidth: 1180, margin: "0 auto", padding: "36px 24px 64px" }}>
        <div style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>

          {/* ── LEFT: Posts ── */}
          <div style={{ flex: 1, minWidth: 0 }}>

            {/* Mobile filter strip (hidden on lg+) */}
            <div className="lg:hidden" style={{ marginBottom: 20, borderBottom: `1px solid ${C.border}`, paddingBottom: 14 }}>
              {/* Mobile search */}
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search articles..."
                style={{
                  width: "100%",
                  padding: "9px 16px",
                  borderRadius: 999,
                  border: `1.5px solid ${C.border}`,
                  background: C.cardBg,
                  fontSize: 13,
                  color: C.body,
                  outline: "none",
                  fontFamily: fontSans,
                  marginBottom: 12,
                  boxSizing: "border-box",
                }}
              />
              {/* Category pills */}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: 999,
                        border: isActive ? `1.5px solid ${C.orange}` : `1.5px solid ${C.border}`,
                        background: isActive ? C.orange : C.cardBg,
                        color: isActive ? "#fff" : C.muted,
                        fontSize: 12,
                        fontWeight: 600,
                        fontFamily: fontSans,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* TOP SECTION: Latest Post + Editor's Picks */}
            {isDefaultView && latestPost && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
                {/* Left: Latest Post */}
                <div>
                  <p
                    style={{
                      fontFamily: fontMono,
                      fontSize: 11,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: C.muted,
                      margin: "0 0 14px",
                    }}
                  >
                    Latest Post
                  </p>
                  <LatestPostCard post={latestPost} onCategoryClick={setActiveCategory} viewCount={viewCounts[latestPost.slug]} />
                </div>

                {/* Right: Editor's Picks */}
                {editorsPicks.length > 0 && (
                  <div>
                    <p
                      style={{
                        fontFamily: fontMono,
                        fontSize: 11,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: C.muted,
                        margin: "0 0 14px",
                      }}
                    >
                      Editor&apos;s Picks
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {editorsPicks.map((post) => (
                        <PickCard key={post.slug} post={post} onCategoryClick={setActiveCategory} viewCount={viewCounts[post.slug]} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── GRID POSTS ── */}
            <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 24 }}>
              {sortedPosts.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0 40px", color: C.muted }}>
                  <p style={{ fontSize: 15, marginBottom: 16 }}>No posts found. Try a different search or category.</p>
                  <button
                    type="button"
                    onClick={() => { setActiveCategory("All"); setSearchTerm(""); }}
                    style={{
                      padding: "9px 22px",
                      borderRadius: 999,
                      background: C.orange,
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                      fontSize: 13,
                      fontWeight: 600,
                      fontFamily: fontSans,
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              ) : gridPosts.length > 0 || !isDefaultView ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {visibleGridPosts.map((post) => (
                      <GridCard key={post.slug} post={post} onCategoryClick={setActiveCategory} viewCount={viewCounts[post.slug]} />
                    ))}
                  </div>

                  {hasMore && (
                    <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
                      <button
                        type="button"
                        onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                        style={{
                          padding: "12px 32px",
                          borderRadius: 999,
                          background: "transparent",
                          color: C.orange,
                          border: `1.5px solid ${C.orange}`,
                          fontSize: 13,
                          fontWeight: 700,
                          fontFamily: fontSans,
                          cursor: "pointer",
                          transition: "background 0.15s, color 0.15s",
                        }}
                        onMouseEnter={(e) => {
                          const btn = e.currentTarget;
                          btn.style.background = C.orange;
                          btn.style.color = "#fff";
                        }}
                        onMouseLeave={(e) => {
                          const btn = e.currentTarget;
                          btn.style.background = "transparent";
                          btn.style.color = C.orange;
                        }}
                      >
                        Load More ({gridPosts.length - visibleCount} remaining)
                      </button>
                    </div>
                  )}
                </>
              ) : null}
            </div>

          </div>

          {/* ── RIGHT SIDEBAR COLUMN ── */}
          {isDesktop && <div style={{ width: 260, flexShrink: 0, display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Search + Filters */}
            <div
              style={{
                background: C.cardBg,
                borderRadius: 14,
                border: `1px solid ${C.border}`,
                padding: "20px 18px 24px",
                boxShadow: "0 2px 12px rgba(26,18,8,0.06)",
              }}
            >
              {/* Search */}
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                style={{
                  padding: "9px 16px",
                  borderRadius: 999,
                  border: `1.5px solid ${C.border}`,
                  background: C.cream,
                  fontSize: 13,
                  color: C.body,
                  outline: "none",
                  fontFamily: fontSans,
                  width: "100%",
                  marginBottom: 20,
                  transition: "border-color 0.15s",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = C.orange; }}
                onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = C.border; }}
              />

              {/* Filters label */}
              <p style={{ fontFamily: fontMono, fontSize: 10, color: C.muted, letterSpacing: "0.14em", textTransform: "uppercase", margin: "0 0 12px" }}>
                Filters
              </p>

              {/* Category pills */}
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      style={{
                        padding: "7px 14px",
                        borderRadius: 999,
                        border: isActive ? `1.5px solid ${C.orange}` : `1.5px solid ${C.border}`,
                        background: isActive ? C.orange : "transparent",
                        color: isActive ? "#fff" : C.muted,
                        fontSize: 12,
                        fontWeight: 600,
                        fontFamily: fontSans,
                        cursor: "pointer",
                        transition: "all 0.15s",
                        textAlign: "left",
                        lineHeight: 1.3,
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          const btn = e.currentTarget;
                          btn.style.background = C.orange;
                          btn.style.borderColor = C.orange;
                          btn.style.color = "#fff";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          const btn = e.currentTarget;
                          btn.style.background = "transparent";
                          btn.style.borderColor = C.border;
                          btn.style.color = C.muted;
                        }
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── CONTACT FORM ── */}
            <div
              style={{
                background: C.cardBg,
                borderRadius: 14,
                border: `1px solid ${C.border}`,
                padding: "20px 18px 24px",
                boxShadow: "0 2px 12px rgba(26,18,8,0.06)",
              }}
            >
              <p style={{ fontFamily: fontMono, fontSize: 10, color: C.muted, letterSpacing: "0.14em", textTransform: "uppercase", margin: "0 0 6px" }}>
                Quick Contact
              </p>
              <p style={{ fontFamily: fontSerif, fontSize: 16, fontWeight: 700, color: C.dark, margin: "0 0 16px", lineHeight: 1.3 }}>
                Get a free consultation
              </p>

              {sidebarStatus === "ok" ? (
                <p style={{ fontSize: 13, color: "#16a34a", fontFamily: fontSans, fontWeight: 600, textAlign: "center", padding: "20px 0" }}>
                  Message sent! We will contact you shortly.
                </p>
              ) : (
                <form onSubmit={handleSidebarSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input
                      required
                      placeholder="First Name"
                      value={sidebarForm.firstName}
                      onChange={(e) => setSidebarForm(f => ({ ...f, firstName: e.target.value }))}
                      style={{ flex: 1, minWidth: 0, padding: "8px 10px", borderRadius: 8, border: `1.5px solid ${C.border}`, background: C.cream, fontSize: 12, fontFamily: fontSans, color: C.body, outline: "none", boxSizing: "border-box" }}
                      onFocus={(e) => { e.target.style.borderColor = C.orange; }}
                      onBlur={(e) => { e.target.style.borderColor = C.border; }}
                    />
                    <input
                      required
                      placeholder="Last Name"
                      value={sidebarForm.lastName}
                      onChange={(e) => setSidebarForm(f => ({ ...f, lastName: e.target.value }))}
                      style={{ flex: 1, minWidth: 0, padding: "8px 10px", borderRadius: 8, border: `1.5px solid ${C.border}`, background: C.cream, fontSize: 12, fontFamily: fontSans, color: C.body, outline: "none", boxSizing: "border-box" }}
                      onFocus={(e) => { e.target.style.borderColor = C.orange; }}
                      onBlur={(e) => { e.target.style.borderColor = C.border; }}
                    />
                  </div>
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number"
                    value={sidebarForm.phone}
                    onChange={(e) => setSidebarForm(f => ({ ...f, phone: e.target.value }))}
                    style={{ padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${C.border}`, background: C.cream, fontSize: 12, fontFamily: fontSans, color: C.body, outline: "none", boxSizing: "border-box", width: "100%" }}
                    onFocus={(e) => { e.target.style.borderColor = C.orange; }}
                    onBlur={(e) => { e.target.style.borderColor = C.border; }}
                  />
                  <textarea
                    required
                    placeholder="Your message..."
                    rows={4}
                    value={sidebarForm.message}
                    onChange={(e) => setSidebarForm(f => ({ ...f, message: e.target.value }))}
                    style={{ padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${C.border}`, background: C.cream, fontSize: 12, fontFamily: fontSans, color: C.body, outline: "none", resize: "vertical", boxSizing: "border-box", width: "100%" }}
                    onFocus={(e) => { e.target.style.borderColor = C.orange; }}
                    onBlur={(e) => { e.target.style.borderColor = C.border; }}
                  />
                  {sidebarStatus === "err" && (
                    <p style={{ fontSize: 11, color: "#dc2626", fontFamily: fontSans }}>Something went wrong. Please try again.</p>
                  )}
                  <button
                    type="submit"
                    disabled={sidebarStatus === "loading"}
                    style={{
                      padding: "10px 16px",
                      borderRadius: 999,
                      border: "none",
                      background: sidebarStatus === "loading" ? C.muted : C.orange,
                      color: "#fff",
                      fontSize: 13,
                      fontWeight: 700,
                      fontFamily: fontSans,
                      cursor: sidebarStatus === "loading" ? "not-allowed" : "pointer",
                      transition: "background 0.15s",
                    }}
                  >
                    {sidebarStatus === "loading" ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>

            {/* ── NEWSLETTER ── */}
            <div
              style={{
                background: C.dark,
                borderRadius: 14,
                padding: "20px 18px 24px",
              }}
            >
              <p style={{ fontFamily: fontMono, fontSize: 10, color: C.orange, letterSpacing: "0.18em", textTransform: "uppercase", margin: "0 0 6px" }}>
                Newsletter
              </p>
              <p style={{ fontFamily: fontSerif, fontSize: 15, fontWeight: 700, color: C.cream, margin: "0 0 6px", lineHeight: 1.3 }}>
                Weekly growth tips
              </p>
              <p style={{ fontFamily: fontSans, fontSize: 12, color: C.muted, margin: "0 0 14px", lineHeight: 1.5 }}>
                SEO, ads, and AI strategies delivered every week.
              </p>

              {sidebarNLStatus === "ok" ? (
                <p style={{ fontSize: 13, color: C.orange, fontFamily: fontSans, fontWeight: 600, textAlign: "center", padding: "8px 0" }}>
                  Subscribed!
                </p>
              ) : (
                <form onSubmit={handleSidebarNewsletter} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <input
                    required
                    type="email"
                    placeholder="your@email.com"
                    value={sidebarNLEmail}
                    onChange={(e) => setSidebarNLEmail(e.target.value)}
                    style={{
                      padding: "9px 12px",
                      borderRadius: 8,
                      border: "1.5px solid rgba(255,255,255,0.12)",
                      background: "rgba(255,255,255,0.06)",
                      fontSize: 12,
                      fontFamily: fontSans,
                      color: C.cream,
                      outline: "none",
                      boxSizing: "border-box",
                      width: "100%",
                    }}
                    onFocus={(e) => { e.target.style.borderColor = C.orange; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; }}
                  />
                  {sidebarNLStatus === "err" && (
                    <p style={{ fontSize: 11, color: "#f87171", fontFamily: fontSans }}>Failed. Try again.</p>
                  )}
                  <button
                    type="submit"
                    disabled={sidebarNLStatus === "loading"}
                    style={{
                      padding: "10px 16px",
                      borderRadius: 999,
                      border: "none",
                      background: C.orange,
                      color: "#fff",
                      fontSize: 13,
                      fontWeight: 700,
                      fontFamily: fontSans,
                      cursor: sidebarNLStatus === "loading" ? "not-allowed" : "pointer",
                    }}
                  >
                    {sidebarNLStatus === "loading" ? "Subscribing..." : "Subscribe"}
                  </button>
                </form>
              )}
            </div>

          </div>}{/* end right column */}

        </div>{/* end flex row */}

        {/* Post count footer note */}
        <p
          style={{
            textAlign: "center",
            width: "100%",
            display: "block",
            fontFamily: fontMono,
            fontSize: 11,
            color: C.muted,
            letterSpacing: "0.1em",
            opacity: 0.7,
            marginTop: 32,
          }}
        >
          {initialBlogPosts.length} article{initialBlogPosts.length !== 1 ? "s" : ""} published &mdash; new posts added regularly
        </p>

        {/* Newsletter: full-width below everything */}
        <NewsletterBanner />
      </div>
    </div>
  );
}
