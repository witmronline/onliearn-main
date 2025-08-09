// src/data/taxonomy.ts

/**
 * ---------
 * Category
 * ---------
 * Each post belongs to ONE category.
 * Categories are broad income paths or systems on the site.
 */
export type Category =
  | "AI Tools"
  | "Freelancing"
  | "Side Hustles"
  | "Content Creation"
  | "Ecommerce"
  | "Automation"
  | "Courses"
  | "Digital Products";

/**
 * UI + meta data per category for use in routes and layout
 */
export const categoryMeta: Record<
  Category,
  {
    slug: string;
    badge: string;
    description: string;
  }
> = {
  "AI Tools": {
    slug: "ai-tools",
    badge: "badge-accent",
    description: "Earn with AI software like ChatGPT, Midjourney, and more.",
  },
  Freelancing: {
    slug: "freelancing",
    badge: "badge-success",
    description:
      "Remote jobs and services on platforms like Upwork and Fiverr.",
  },
  "Side Hustles": {
    slug: "side-hustles",
    badge: "badge-primary",
    description: "Fast-start income ideas using free or low-cost tools.",
  },
  "Content Creation": {
    slug: "content-creation",
    badge: "badge-info",
    description: "Earn by creating content — blogs, YouTube, social media.",
  },
  Ecommerce: {
    slug: "ecommerce",
    badge: "badge-warning",
    description: "Sell physical or print-on-demand products online.",
  },
  Automation: {
    slug: "automation",
    badge: "badge-secondary",
    description: "Save time and scale income with smart tools and workflows.",
  },
  Courses: {
    slug: "courses",
    badge: "badge-neutral",
    description: "Learn or sell online courses to boost digital income.",
  },
  "Digital Products": {
    slug: "digital-products",
    badge: "badge-error",
    description:
      "Sell ebooks, templates, or bundles on platforms like Gumroad.",
  },
};

/**
 * -----
 * Tag
 * -----
 * Tags are specific tools, strategies, platforms, or tones. Multiple per post.
 */
export type Tag =
  // Platforms
  | "ChatGPT"
  | "Midjourney"
  | "Claude"
  | "Notion AI"
  | "Upwork"
  | "Fiverr"
  | "YouTube"
  | "TikTok"
  | "Gumroad"
  | "Ko-fi"
  | "Substack"
  | "Shopify"
  | "Printful"
  | "Etsy"
  | "Amazon KDP"

  // Strategies
  | "Prompt Engineering"
  | "Content Automation"
  | "Video Editing AI"
  | "Passive Income"
  | "Affiliate Marketing"
  | "Email Marketing"
  | "Dropshipping"
  | "Print on Demand"
  | "Selling Courses"
  | "Niche Blogging"
  | "SEO"

  // Tool Types
  | "Text Generator"
  | "Image Generator"
  | "Video Tool"
  | "No-code Builder"
  | "AI Chatbot"

  // Content Style & Use Cases
  | "Beginner Friendly"
  | "Sassy"
  | "Step-by-Step"
  | "Zero Budget"
  | "Case Study";

/**
 * Category list — used for filters, dropdowns, menus, etc.
 */
export const categories: Category[] = Object.keys(categoryMeta) as Category[];

/**
 * Full list of supported tags — for metadata, filters, SEO.
 */
export const tags: Tag[] = [
  // Platforms
  "ChatGPT",
  "Midjourney",
  "Claude",
  "Notion AI",
  "Upwork",
  "Fiverr",
  "YouTube",
  "TikTok",
  "Gumroad",
  "Ko-fi",
  "Substack",
  "Shopify",
  "Printful",
  "Etsy",
  "Amazon KDP",

  // Strategies
  "Prompt Engineering",
  "Content Automation",
  "Video Editing AI",
  "Passive Income",
  "Affiliate Marketing",
  "Email Marketing",
  "Dropshipping",
  "Print on Demand",
  "Selling Courses",
  "Niche Blogging",
  "SEO",

  // Tool Types
  "Text Generator",
  "Image Generator",
  "Video Tool",
  "No-code Builder",
  "AI Chatbot",

  // Styles / Meta Tags
  "Beginner Friendly",
  "Sassy",
  "Step-by-Step",
  "Zero Budget",
  "Case Study",
];
