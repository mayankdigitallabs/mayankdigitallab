export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readTime: string;
  keywords?: string[];
  featured?: boolean;
  published: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-mcp-model-context-protocol",
    title: "What is MCP (Model Context Protocol)? Complete Guide 2026",
    description: "Learn what MCP (Model Context Protocol) is, how it works, and how people worldwide use it. Step-by-step setup guide, 20 real-world use cases, code examples, and architecture diagrams.",
    date: "2026-04-06",
    category: "MCP & AI",
    readTime: "25 min read",
    keywords: ["MCP", "Model Context Protocol", "AI tools", "Claude", "Anthropic", "AI integration"],
    featured: true,
    published: true,
  },
  {
    slug: "ai-dealer-intelligence-system",
    title: "How to Build an AI-Powered Dealer Intelligence System That Scales Globally",
    description: "A complete technical guide to building an AI dealer scoring, WhatsApp automation, and Google Sheets pipeline for global B2B manufacturers.",
    date: "2026-04-06",
    category: "B2B Automation",
    readTime: "14 min read",
    keywords: ["AI dealer intelligence", "B2B sales automation", "WhatsApp automation", "Google Apps Script", "lead scoring"],
    featured: false,
    published: true,
  },
  {
    slug: "complete-seo-guide-2026",
    title: "Complete SEO Guide 2026: How to Rank #1 on Google (Step-by-Step)",
    description: "Master SEO in 2026 with this complete step-by-step guide covering keyword research, on-page, technical, and off-page SEO.",
    date: "2026-04-07",
    category: "SEO & Digital Marketing",
    readTime: "20 min read",
    keywords: ["SEO guide 2026", "how to rank #1 on Google", "technical SEO", "on-page SEO", "off-page SEO"],
    featured: false,
    published: true,
  },
  {
    slug: "n8n-vs-make-vs-zapier-complete-guide-2026",
    title: "n8n vs Make vs Zapier vs Pabbly vs Power Automate: Ultimate Automation Tools Guide 2026",
    description: "The world's most complete guide to automation tools in 2026. Compare n8n, Make, Zapier, Pabbly Connect, ActivePieces, Pipedream & Power Automate.",
    date: "2026-04-07",
    category: "AI & Automation",
    readTime: "30 min read",
    keywords: ["n8n", "Make.com", "Zapier", "Pabbly Connect", "workflow automation", "no-code tools"],
    featured: false,
    published: true,
  },
  {
    slug: "cloud-misconfiguration-cost-guide-2026",
    title: "Cloud Misconfiguration: The Real Cost and How to Prevent It (2026)",
    description: "Cloud misconfiguration causes billions in losses yearly. Learn the real costs, common mistakes, and how to prevent cloud security breaches in 2026.",
    date: "2026-04-09",
    category: "Cloud Security",
    readTime: "8 min read",
    keywords: ["cloud misconfiguration", "cloud security", "AWS security", "cloud data breach", "cloud cost", "DevSecOps"],
    featured: false,
    published: true,
  },
  {
    slug: "wordpress-shopify-future-ai-2026",
    title: "WordPress and Shopify Future in AI Era — Will They Survive or Thrive? [2026 Guide]",
    description: "WordPress and Shopify future in AI era — will they survive or die? Complete 2026 guide with AI tools, setup tips, and market analysis.",
    date: "2026-04-09",
    category: "Web Development",
    readTime: "8 min read",
    keywords: ["WordPress and Shopify future", "WordPress vs Shopify 2026", "will WordPress survive AI", "Shopify AI tools", "WordPress AI plugins", "ecommerce future AI"],
    featured: false,
    published: true,
  },
  {
    slug: "n8n-mcp-guide-2026",
    title: "n8n-MCP: Complete Beginner's Guide 2026 [With Setup Steps]",
    description: "n8n-MCP lets Claude and other AI tools build n8n workflows automatically. Learn what it is, how to set it up, and start automating in 5 minutes. Free guide 2026.",
    date: "2026-04-11",
    category: "AI & Automation",
    readTime: "8 min read",
    keywords: ["n8n-mcp", "n8n mcp server", "n8n ai automation", "claude n8n", "mcp server n8n", "n8n workflow automation ai", "model context protocol n8n", "ai workflow builder", "n8n claude desktop", "n8n automation 2026"],
    featured: false,
    published: true,
  },
  {
    slug: "claude-mcp-shopify-wordpress-connector-guide-2026",
    title: "Claude MCP Connector for Shopify & WordPress: Full Setup Guide 2026",
    description: "Claude MCP connectors for Shopify and WordPress explained: full setup guide, advantages, disadvantages, and real use cases. Start automating your store or site with AI in 2026.",
    date: "2026-04-11",
    category: "AI & Automation",
    readTime: "8 min read",
    keywords: ["Claude MCP connector", "Shopify MCP setup", "WordPress MCP connector", "AI ecommerce automation", "Claude AI Shopify", "Model Context Protocol WordPress", "MCP setup guide 2026", "Claude connector advantages", "AI store automation", "Claude AI website automation"],
    featured: false,
    published: true,
  },
  {
    slug: "website-losing-customers-first-5-seconds-2026",
    title: "Why Your Website Is Losing Customers in the First 5 Seconds (2026)",
    description: "Your website is losing customers in the first 5 seconds. Learn the 7 biggest reasons visitors leave instantly and how to fix each one for more leads and sales.",
    date: "2026-04-13",
    category: "Web Development & UX",
    readTime: "8 min read",
    keywords: [
      "website losing customers",
      "website bounce rate",
      "improve website conversions",
      "website speed optimization",
      "reduce bounce rate",
      "website UX mistakes",
      "conversion rate optimization"
    ],
    featured: false,
    published: true,
  },
  {
    slug: "vibe-coding-ai-assisted-development-guide-2026",
    title: "What is Vibe Coding? AI-Assisted Development Guide 2026",
    description: "Vibe coding lets you build real software by describing what you want in plain English — AI writes the code for you. Learn how it works, best tools, and who should use it in 2026.",
    date: "2026-04-15",
    category: "AI & Automation",
    readTime: "9 min read",
    keywords: ["vibe coding", "AI-assisted development", "AI coding tools", "build apps without coding", "cursor AI", "bolt.new", "GitHub Copilot"],
    featured: false,
    published: true,
  },
  {
    slug: "chatgpt-vs-claude-vs-gemini-comparison-2026",
    title: "ChatGPT vs Claude vs Gemini: The Definitive AI Chatbot Comparison 2026",
    description: "ChatGPT vs Claude vs Gemini — full 2026 comparison: features, pricing, coding benchmarks, writing quality, and which AI chatbot is right for you.",
    date: "2026-04-15",
    category: "AI & Automation",
    readTime: "8 min read",
    keywords: ["ChatGPT vs Claude vs Gemini", "best AI chatbot 2026", "Claude vs ChatGPT", "Gemini vs ChatGPT", "AI chatbot comparison", "ChatGPT features 2026", "Claude 3.7 vs GPT-4o", "Gemini 2.5 Pro review", "best AI for coding", "best AI for writing", "AI tools comparison 2026"],
    featured: false,
    published: true,
  },
  {
    slug: "agentic-ai-devops-guide-2026",
    title: "Agentic AI in DevOps: Complete Beginner's Guide 2026",
    description: "Agentic AI in DevOps lets AI agents independently build, test, fix, and deploy software. Learn how it works, top tools in 2026, and how to get started safely.",
    date: "2026-04-16",
    category: "AI & Automation",
    readTime: "8 min read",
    keywords: ["agentic AI DevOps", "AI in DevOps 2026", "AI DevOps automation", "agentic AI tools", "DevOps AI agents", "AI-powered CI/CD", "autonomous DevOps", "self-healing infrastructure", "LLM DevOps", "AI pipeline automation", "optimize DevOps with AI"],
    featured: false,
    published: true,
  },
  {
    slug: "cloud-misconfiguration-security-guide-2026",
    title: "Cloud Misconfiguration Security: Complete Guide 2026",
    description:
      "Cloud misconfiguration security is the #1 cause of cloud data breaches in 2026. Learn what it is, real examples, how to fix it, and the best tools to stay protected.",
    date: "2026-04-16",
    category: "Cloud Security",
    readTime: "8 min read",
    keywords: [
      "cloud misconfiguration security",
      "cloud security misconfiguration",
      "cloud data breach",
      "AWS misconfiguration",
      "fix cloud security",
      "cloud security best practices 2026",
      "IAM misconfiguration",
      "cloud storage security",
      "prevent cloud breach",
      "cloud security tools",
    ],
    featured: false,
    published: true,
  },
  {
    slug: "best-ide-code-editors-complete-guide-2026",
    title: "Best IDE & Code Editors in 2026 — Complete Comparison Guide [With Install Steps + Vibe Coding]",
    description:
      "Best IDE and code editors in 2026 — VS Code, JetBrains, Cursor, Vim, Neovim compared. Downloads, features, install guides, and vibe coding explained. Global guide.",
    date: "2026-04-16",
    category: "Web Development",
    readTime: "22 min read",
    keywords: [
      "best IDE 2026",
      "VS Code download",
      "code editor comparison",
      "JetBrains IDE",
      "vibe coding",
      "Cursor AI IDE",
      "Neovim",
      "free code editors",
      "IDE install guide",
      "VS Code vs JetBrains",
    ],
    featured: false,
    published: true,
  },
  {
    slug: "how-to-do-affiliate-marketing-with-hostinger-2026",
    title: "How to Do Affiliate Marketing with Hostinger in 2026 — Complete Beginner's Guide",
    description: "Learn how to do affiliate marketing with Hostinger in 2026. Step-by-step guide to earn passive income — commissions, strategies, and real tips for beginners.",
    date: "2026-04-17",
    category: "Affiliate Marketing",
    readTime: "8 min read",
    keywords: [
      "hostinger affiliate marketing",
      "hostinger affiliate program",
      "how to earn with hostinger",
      "hostinger commission",
      "web hosting affiliate",
      "affiliate marketing 2026",
      "passive income affiliate",
      "promote hostinger",
    ],
    featured: false,
    published: true,
  },
  {
    slug: "website-cost-gurugram-2025",
    title: "Website Cost in Gurugram 2025 — Real Price Breakdown [No Fluff]",
    description:
      "How much does a website cost in Gurugram in 2025? Get real price breakdowns for basic, business, and eCommerce websites — no fluff, just honest numbers.",
    date: "2026-04-17",
    category: "Web Development",
    readTime: "8 min read",
    keywords: [
      "website cost in Gurugram",
      "web design price Gurugram",
      "website development charges",
      "ecommerce website cost Gurugram",
      "small business website price",
      "freelancer vs agency website",
      "website making cost India 2025",
      "WordPress website cost",
    ],
    featured: false,
    published: true,
  },
  // Add more blog posts here as you create them
  // {
  //   slug: "your-new-blog-slug",
  //   title: "Your Blog Title",
  //   description: "Brief description of your blog post",
  //   date: "2026-04-06",
  //   readTime: "10 min read",
  //   featured: false,
  //   published: true,
  // },
];

export const getAllBlogPosts = () => {
  return blogPosts.filter(post => post.published);
};

export const getFeaturedBlogPosts = () => {
  return blogPosts.filter(post => post.published && post.featured);
};

export const getBlogPostBySlug = (slug: string) => {
  return blogPosts.find(post => post.slug === slug && post.published);
};
