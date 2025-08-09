import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import remarkFrontmatter from "remark-frontmatter";
import remarkSlug from "remark-slug"; // ✅ Required for matching IDs
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import { toString } from "mdast-util-to-string";
import type { Root } from "mdast";

export async function getToc(markdown: string) {
  try {
    const processor = unified()
      .use(remarkParse)
      .use(remarkFrontmatter, ["yaml", "toml"])
      .use(remarkMdx)
      .use(remarkGfm)
      .use(remarkSlug); // ✅ add this line

    const tree = processor.parse(markdown);
    const tocItems: { id: string; text: string; tagName: string }[] = [];

    await processor.run(tree);

    visit(tree, "heading", (node: any) => {
      if (node.depth === 2) {
        const text = toString(node);
        const id = node.data?.id;
        if (id) {
          tocItems.push({
            id,
            text,
            tagName: "h2",
          });
        }
      }
    });

    return tocItems;
  } catch (err) {
    console.error("TOC Generation Error:", err);
    return [];
  }
}
