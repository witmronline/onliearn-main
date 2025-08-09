export function getGeneralTagOrCategoryMeta(filterType: "tags" | "category") {
  const isTag = filterType === "tags";
  const label = isTag ? "Tags" : "Categories";

  return {
    title: `Browse ${label} — OnliLearn Blog`,
    description: `Explore all ${label.toLowerCase()} used on the OnliLearn blog. Find curated content to help you make money online, discover tools, and grow smarter.`,
    type: "WebPage",
    canonicalURL: `https://onlilearn.netlify.app/blog/${isTag ? "tag" : "category"}`,
    tags: [
      `onlilearn ${label.toLowerCase()}`,
      `${label.toLowerCase()} list`,
      "blog topics",
      "make money online",
      "online income blog",
    ],
  };
}
