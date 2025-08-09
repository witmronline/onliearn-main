// src/config/resources.ts

import { features } from "../features";

/**
 * 📚 Resources Page Configuration
 *
 * By default, this `resources` object pulls all sections from `features.ts`, which includes:
 * - `courses` (uses CourseCard)
 * - `tools` (uses ToolCard)
 * - `themes` (uses ThemeCard)
 *
 * ✅ To add a new resource section:
 * 1. Create a new entry below (e.g., `ebooks`, `plugins`, `templates`, etc.).
 * 2. Make sure a matching card component is created and registered in:
 *    `src/components/content/ResourceGrid.tsx`
 * 3. If you're using global search, update the search API to handle this new `type`.
 *
 * Example:
 * ```ts
 * ebooks: {
 *   id: "ebooks",
 *   image: "/assets/my-ebook.jpg",
 *   title: "Free Downloadable eBooks",
 *   badge: "New",
 *   href: "/resources/ebooks",
 *   description: "Curated free eBooks to deepen your knowledge.",
 * }
 * ```
 *
 * 🛠 You can override existing sections from `features.ts` by redefining them here.
 */

export const resources = {
  ...features,

  // Uncomment and customize below to override or add new resource sections:

  // courses: {
  //   id: "courses",
  //   image: "/assets/wlUuH6yoMByBgbrY.webp",
  //   title: "Top Udemy Courses to Level Up",
  //   badge: "Curated",
  //   href: "/resources/courses",
  //   description:
  //     "Discover the best curated courses to sharpen your skills and accelerate your career growth.",
  // },

  // ebooks: {
  //   id: "ebooks",
  //   image: "/assets/ebooks.jpg",
  //   title: "Free eBooks for Online Income",
  //   badge: "New",
  //   href: "/resources/ebooks",
  //   description:
  //     "Download free guides and books to master online income strategies.",
  // },

  // templates: {
  //   id: "templates",
  //   image: "/assets/templates.jpg",
  //   title: "Free Web Templates",
  //   badge: "Design",
  //   href: "/resources/templates",
  //   description:
  //     "Premium HTML and Astro templates to kickstart your project design.",
  // },
};
