import { cn } from "@utils";

export default function Prose({ children, ...props }: Props) {
  return (
    <div
      itemprop="articleBody"
      class={cn([
        "prose prose-lg text-base-content font-outfit mx-auto max-w-[62ch]",
        "dark:prose-invert",
        "leading-[1.85] tracking-normal",

        // ✅ Headings
        // "prose-h1:font-bold prose-h1:text-2xl md:prose-h1:text-3xl prose-h1:mb-6",
        "prose-h2:scroll-mt-24 prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-xl md:prose-h2:text-2xl prose-h2:font-semibold",
        "prose-h3:mt-10 prose-h3:mb-3 prose-h3:text-lg prose-h3:font-semibold prose-h3:leading-tight",
        "prose-h4:mt-8 prose-h4:mb-2 prose-h4:text-base prose-h4:font-medium",

        // ✅ Paragraphs
        "prose-p:my-5 prose-p:first:my-0 prose-p:last:mb-0 prose-p:hyphens-auto",
        "prose-li:hyphens-auto",

        // ✅ Lists
        "prose-ul:pl-6 prose-ul:my-6 prose-li:mb-2 prose-li:leading-relaxed",

        // ✅ Links
        "prose-a:text-primary hover:prose-a:underline",
        "visited:prose-a:text-primary/80 dark:visited:prose-a:text-primary/90",
        "focus-visible:outline-primary/70 focus-visible:rounded-sm focus-visible:outline",

        // ✅ Code blocks
        "prose-code:text-base-content prose-code:bg-base-100",
        "prose-code:rounded prose-code:px-1.5 prose-code:py-1",
        "prose-pre:bg-base-200 dark:prose-pre:bg-base-100/10 prose-pre:p-4 prose-pre:rounded-xl prose-pre:my-6",

        // ✅ Tables
        "prose-table:my-6 prose-th:text-left prose-th:px-4 prose-td:px-4",
        "prose-th:py-2 prose-td:py-2 prose-tr:even:bg-base-200",
        "prose-th:border prose-td:border prose-table:border",
        "prose-table:border-base-300 prose-th:border-base-300 prose-td:border-base-200",

        // ✅ Images
        "prose-img:rounded-xl prose-img:my-6",

        // ✅ Blockquotes
        "prose-blockquote:border-l-4 prose-blockquote:pl-4 prose-blockquote:my-6 prose-blockquote:text-base-content/70",

        // ✅ HRs
        "prose-hr:my-10 border-base-300",
        [props?.class, props?.["class:list"]].filter(Boolean),
      ])}
    >
      {children}
    </div>
  );
}
