import { slugify } from "@/utils";
import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

let cachedPosts: BlogPost[] | null = null;

/**
 * Fetch all blog posts and cache them.
 * Posts are sorted by `pubDate` in descending order.
 */
async function fetchPosts(): Promise<BlogPost[]> {
  if (!cachedPosts) {
    cachedPosts = (await getCollection("blog")).sort(
      (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
    );
  }
  return cachedPosts;
}

/**
 * Generate search-ready items from all blog posts.
 */
export async function generateSearchItems() {
  const posts = await getAllPosts();

  return posts.map((post) => ({
    title: post.data.title || "",
    description: post.data.description || "",
    tags: post.data.tags || [],
    slug: post.slug, // Adjust if your blog route is different
  }));
}

/**
 * Get all blog posts.
 */
export async function getAllPosts(): Promise<BlogPost[]> {
  return fetchPosts();
}

type Field = "category" | "tags";

/**
 * Suggests similar posts based on tag overlap.
 *
 * @param currentSlug - The slug of the current post to exclude.
 * @param tags - Tags of the current post.
 * @param limit - Max number of suggested posts to return.
 */
export async function getSuggestedPosts(
  currentSlug: string,
  tags: string[] = [],
  limit: number = 4,
): Promise<BlogPost[]> {
  if (!tags.length) return [];

  const posts = await fetchPosts();

  const suggestions = posts
    .filter(
      (post) => post.slug !== currentSlug && Array.isArray(post.data.tags),
    )
    .map((post) => {
      const matchedTags = tags.filter((tag) => post.data.tags!.includes(tag));
      return { post, matchedCount: matchedTags.length };
    })
    .filter(({ matchedCount }) => matchedCount > 0)
    .sort((a, b) =>
      b.matchedCount !== a.matchedCount
        ? b.matchedCount - a.matchedCount
        : b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf(),
    )
    .slice(0, limit)
    .map(({ post }) => post);

  return suggestions;
}

/**
 * Get all unique values for a specific metadata field (e.g., "tags" or "category"),
 * with optional slugification.
 */
type UniqueValue = { name: string; slug?: string };

export async function getUniqueValues(
  field: Field,
  slugifyValues: boolean = true,
): Promise<UniqueValue[]> {
  const posts = await fetchPosts();

  const rawValues = posts.flatMap((post) => {
    const raw = post.data[field];
    const items = Array.isArray(raw) ? raw : raw ? [raw] : [];
    return items
      .filter((item) => typeof item === "string" || typeof item === "number")
      .map((item) => item.toString().trim())
      .filter(Boolean);
  });

  const uniqueNames = Array.from(new Set(rawValues)).sort((a, b) =>
    a.localeCompare(b),
  );

  return uniqueNames.map((name) => ({
    name,
    ...(slugifyValues && { slug: slugify(name) }),
  }));
}

/**
 * Get all posts matching a specific flexible text value for a given field.
 */

export async function getPostsByField(
  field: Field,
  value: string,
): Promise<BlogPost[]> {
  const posts = await fetchPosts();
  const inputRaw = value.trim().toLowerCase();
  const inputSlug = slugify(inputRaw);

  return posts.filter((post) => {
    const rawField = post.data[field];
    const items = Array.isArray(rawField)
      ? rawField
      : rawField
        ? [rawField]
        : [];

    return items.some((item) => {
      if (!item) return false;

      const raw = item.toString().trim();
      const lower = raw.toLowerCase();
      const slug = slugify(lower);

      return (
        lower === inputRaw ||
        slug === inputSlug ||
        lower.includes(inputRaw) ||
        slug.includes(inputSlug)
      );
    });
  });
}

/**
 * Count the number of posts for each unique value in a field (e.g., tags or categories),
 * while normalizing values (e.g., treating "AI" and "ai" as the same).
 *
 * @param field - The field to count ('tags' or 'category').
 * @param slugifyValues - Whether to generate a slug for each unique field name.
 * @returns An array of objects containing the field name, count, and optional slug.
 */
interface FieldCount {
  name: string;
  count: number;
  slug?: string;
}

export async function getFieldCounts(
  field: Field,
  slugifyValues = true,
): Promise<FieldCount[]> {
  const posts = await fetchPosts();

  const counts: Record<string, { name: string; count: number }> = {};

  for (const post of posts) {
    const rawField = post.data[field];
    const items = Array.isArray(rawField)
      ? rawField
      : rawField
        ? [rawField]
        : [];

    for (const item of items) {
      if (!item) continue;

      const raw = item.toString().trim();
      const key = slugify(raw.toLowerCase()); // normalized key

      if (!counts[key]) {
        counts[key] = {
          name: raw, // Preserve original casing
          count: 1,
        };
      } else {
        counts[key].count += 1;
      }
    }
  }

  const result: FieldCount[] = Object.values(counts).map(({ name, count }) => ({
    name,
    count,
    ...(slugifyValues && { slug: slugify(name) }),
  }));

  return result.sort((a, b) => a.name.localeCompare(b.name)); // Alphabetical sort
}
