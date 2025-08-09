// config/resources/searchOptions.ts

export const searchOptions = {
  courses: {
    label: "Courses",
    filters: ["React", "Design", "Freelancing"],
    subtitle:
      "Discover trending online courses for skill-building and success.",
  },
  tools: {
    label: "Tools",
    filters: ["AI Tools", "SEO", "Productivity"],
    subtitle: "Find AI tools, SEO apps, and productivity boosters.",
  },
  themes: {
    label: "Themes",
    filters: ["Landing", "Portfolio", "Ecommerce"],
    subtitle: "Explore templates for landing pages, portfolios, and stores.",
  },
  "": {
    label: "All",
    filters: [],
    subtitle:
      "Find tools, templates, and apps that help you make money online.",
  },
} satisfies Record<
  string,
  { label: string; filters: string[]; subtitle: string }
>;
