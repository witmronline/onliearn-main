import { getAllPosts } from "../lib/posts"; // Adjust the path as needed

export async function GET() {
  const posts = await getAllPosts();

  const items = posts.map((post) => ({
    image: post.data.heroImage,
    title: post.data.title ?? "",
    description: post.data.description ?? "",
    category: post.data.category ?? "",
    tags: post.data.tags ?? [],
    slug: post.slug, // Adjust based on your blog route
  }));

  return new Response(JSON.stringify(items), {
    headers: {
      "Content-Type": "application/json",
    },
  });
}
