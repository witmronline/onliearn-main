// src/data/categories.ts

export type CategorySlug =
  | "make-money"
  | "ai-tools"
  | "digital-products"
  | "learn-courses"
  | "websites-blogging"
  | "tools-resources"
  | "case-studies";

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  tag: string;
  badge: string;
  description?: string;
}

export const categories: Record<CategorySlug, CategoryMeta> = {
  "make-money": {
    slug: "make-money",
    name: "Make Money Online",
    tag: "money",
    badge: "badge-primary",
    description: "Action-based methods and guides to earn income online.",
  },
  "ai-tools": {
    slug: "ai-tools",
    name: "AI Tools & Automation",
    tag: "ai",
    badge: "badge-accent",
    description: "Use AI tools to automate, create, and earn faster.",
  },
  "digital-products": {
    slug: "digital-products",
    name: "Digital Products",
    tag: "products",
    badge: "badge-info",
    description: "Sell ebooks, templates, and digital goods for profit.",
  },
  "learn-courses": {
    slug: "learn-courses",
    name: "Learning & Courses",
    tag: "courses",
    badge: "badge-success",
    description: "Skill-building paths that directly lead to online income.",
  },
  "websites-blogging": {
    slug: "websites-blogging",
    name: "Website & Blogging",
    tag: "web",
    badge: "badge-secondary",
    description: "Build and grow your own income-generating site or blog.",
  },
  "tools-resources": {
    slug: "tools-resources",
    name: "Tools & Resources",
    tag: "tools",
    badge: "badge-warning",
    description: "Curated tools, templates, and platforms to save time.",
  },
  "case-studies": {
    slug: "case-studies",
    name: "Challenges & Case Studies",
    tag: "challenge",
    badge: "badge-error",
    description: "Real examples and experiments of online income systems.",
  },
};
