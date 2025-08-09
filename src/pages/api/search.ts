import type { APIRoute } from "astro";
import Fuse from "fuse.js";

import { getAllPosts } from "@/lib/posts";
import { tools } from "@/data/resources/tools";
import { themes } from "@/data/resources/themes";
import { courses } from "@/data/resources/courses";

async function getSearchData() {
  const posts = await getAllPosts();

  const blogs = posts.map((post) => ({
    image: post.data.heroImage,
    title: post.data.title ?? "",
    description: post.data.description ?? "",
    category: post.data.category ?? "",
    tags: post.data.tags ?? [],
    slug: post.slug,
  }));

  return {
    blogs,
    courses,
    tools,
    themes,
  };
}

export const GET: APIRoute = async ({ request }) => {
  const url = new URL(request.url);

  const typeParam = (url.searchParams.get("type") ?? "").toLowerCase();
  const limit = Math.max(
    1,
    parseInt(url.searchParams.get("limit") ?? "10", 10),
  );
  const offset = Math.max(
    0,
    parseInt(url.searchParams.get("offset") ?? "0", 10),
  );
  const query = url.searchParams.get("search")?.toLowerCase().trim() || "";

  // --- Organize content by type
  const dataMap = {
    ...(await getSearchData()),
  } as const;

  // --- Handle unknown content type
  if (!Object.hasOwn(dataMap, typeParam)) {
    return new Response(
      JSON.stringify({ error: `Unknown type: "${typeParam}"` }),
      { status: 404 },
    );
  }

  let items = dataMap[typeParam as keyof typeof dataMap];

  // --- Fuse.js fuzzy search (if query is provided)
  if (query) {
    const fuseKeys: Record<string, string[]> = {
      blogs: ["title", "description", "category", "tags"],
      courses: ["title", "description", "instructor", "site"],
      tools: ["title", "description", "category", "tags"],
      themes: ["title", "description", "category", "tags"],
    };

    const fuse = new Fuse(items, {
      keys: fuseKeys[typeParam],
      threshold: 0.4,
    });

    const searchResults = fuse.search(query);
    items = searchResults.map((r) => r.item);
  }

  // --- Apply pagination
  const paginated = items.slice(offset, offset + limit);

  // --- Return response
  return new Response(
    JSON.stringify({
      type: typeParam,
      offset,
      limit,
      total: items.length,
      items: paginated,
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=60",
      },
    },
  );
};
