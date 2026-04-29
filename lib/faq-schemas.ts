// lib/faq-schemas.ts
// FAQ JSON-LD schemas for all blog pages
// Import and inject via <Script> in each page.tsx

export const faqSchemas: Record<string, object> = {
  "what-is-mcp-model-context-protocol": {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is MCP (Model Context Protocol)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MCP (Model Context Protocol) is an open standard by Anthropic that lets AI models like Claude connect to external tools, databases, and APIs in a structured way — enabling AI agents to take real actions, not just generate text.",
        },
      },
      {
        "@type": "Question",
        name: "How does Model Context Protocol work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MCP defines a standard interface between an AI model and external services. The AI sends a structured request to an MCP server, the server executes the action (searching the web, reading a file, calling an API), and returns the result to the AI.",
        },
      },
      {
        "@type": "Question",
        name: "Is MCP free to use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The MCP specification is open-source and free. You can build your own MCP servers or use existing ones. Costs depend only on the AI model API and any third-party services you connect to.",
        },
      },
      {
        "@type": "Question",
        name: "Who created MCP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MCP was created by Anthropic, the AI safety company behind Claude. It was released as an open standard so any AI model or tool provider can implement it.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between MCP and a regular API?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A regular API requires custom code for every integration. MCP provides one universal standard — so an AI can connect to any MCP-compatible tool without writing custom integration code for each one.",
        },
      },
    ],
  },

  "n8n-vs-make-vs-zapier-complete-guide-2026": {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the difference between n8n, Make, and Zapier?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "n8n is open-source and self-hostable with no per-task fees. Make (formerly Integromat) is cloud-based with a visual flow builder. Zapier is easiest to use but most expensive at scale. n8n is best for developers; Zapier is best for non-technical users.",
        },
      },
      {
        "@type": "Question",
        name: "Is n8n better than Zapier in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For technical users running high-volume automations, n8n is better — it's free to self-host and more flexible. For beginners with simple workflows, Zapier is easier to start with.",
        },
      },
      {
        "@type": "Question",
        name: "Is n8n free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. n8n is free when self-hosted on your own server. The cloud version has a free tier and paid plans from around $20/month. Unlike Zapier, self-hosted n8n has no per-task or per-workflow fees.",
        },
      },
      {
        "@type": "Question",
        name: "Which automation tool is best for beginners?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Zapier is the easiest automation tool for beginners — no coding required, thousands of pre-built integrations, and a very intuitive interface. Make is a good middle ground — more powerful than Zapier but easier than n8n.",
        },
      },
      {
        "@type": "Question",
        name: "Can n8n connect to AI models like Claude or GPT?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. n8n has built-in nodes for OpenAI, Anthropic (Claude), Google Gemini, and other AI models. You can build AI-powered automation workflows that generate content, classify data, or make decisions automatically.",
        },
      },
    ],
  },

  "complete-seo-guide-2026": {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is SEO and why does it matter in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SEO (Search Engine Optimisation) is the process of making your website appear higher in Google search results without paying for ads. In 2026 it matters more than ever because over 60% of website traffic still comes from organic Google search.",
        },
      },
      {
        "@type": "Question",
        name: "How long does SEO take to show results?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For new websites, SEO typically takes 3 to 6 months to show significant results. For established sites, improvements can appear within 2 to 4 weeks. Low-competition long-tail keywords can rank within 3 to 7 days.",
        },
      },
      {
        "@type": "Question",
        name: "What is the most important SEO ranking factor in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In 2026, the top ranking factors are content quality and depth, page experience (Core Web Vitals), topical authority (publishing many related articles), and backlinks from trusted websites.",
        },
      },
      {
        "@type": "Question",
        name: "Is technical SEO still important in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Technical SEO — including page speed, mobile-friendliness, structured data, and canonical tags — is still critical. Without it, even great content may not get indexed or ranked properly by Google.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between on-page and off-page SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "On-page SEO is everything on your website — content, title tags, meta descriptions, internal links. Off-page SEO is everything outside your site — mainly backlinks from other websites that signal trust and authority to Google.",
        },
      },
    ],
  },

  "ai-dealer-intelligence-system": {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is an AI dealer intelligence system?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "An AI dealer intelligence system is software that uses AI to help B2B sales teams analyse dealer performance, predict sales trends, automate reports, and prioritise leads — without manual data crunching.",
        },
      },
      {
        "@type": "Question",
        name: "How does AI improve dealer management?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "AI improves dealer management by automating data collection from multiple sources, identifying underperforming dealers, predicting regional demand spikes, and generating weekly performance reports automatically.",
        },
      },
      {
        "@type": "Question",
        name: "Is an AI dealer intelligence system expensive?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Costs vary. Enterprise platforms like Salesforce Einstein cost $50–$300/user/month. Custom-built systems using open-source AI tools can be developed for $5,000–$20,000 as a one-time build with minimal ongoing fees.",
        },
      },
      {
        "@type": "Question",
        name: "Which industries use AI dealer intelligence systems?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "AI dealer intelligence is most common in automotive, FMCG, manufacturing, pharmaceutical distribution, and electronics — any industry with a large network of regional dealers generating high volumes of sales data.",
        },
      },
    ],
  },
};
