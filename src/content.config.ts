import { z, defineCollection } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().optional(),
    heroImage: z.string().optional(),
    ttsAudio: z.string().optional(),
    tags: z.array(z.string()).optional(),
    updatedDate: z.coerce.date().optional(),
    seoTags: z.array(z.string()).optional(),
    readTime: z.string().optional(),
    category: z.string(), // ← Add this line
  }),
});

export const collections = {
  blog,
};
