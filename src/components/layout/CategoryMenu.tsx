import { cn, slugify } from "@utils";
import { getFieldCounts } from "@/lib/posts";
import { Layers, Tag } from "lucide-preact";
import Badge from "../base/Badge";

export interface Props {
  currentCategory: string | undefined;
  class?: string;
  [key: string]: any;
}

const categories = await getFieldCounts("category");

export default function CategoryMenus({
  currentCategory = "",
  class: className,
  ...restProps
}: Props) {
  if (typeof currentCategory !== "string") {
    throw new Error("currentCategory must be a string");
  }

  const activeCategory = currentCategory;

  return (
    <div class={cn("w-full overflow-visible", className)} {...restProps}>
      <div class="relative w-full">
        <div class="flex w-full items-center gap-3 md:gap-4">
          {/* All Categories */}
          <div class="flex-shrink-0">
            <a
              href="/blog/categories"
              aria-current={!activeCategory ? "true" : undefined}
            >
              <Badge
                size="lg"
                class="text-xs"
                variant={!activeCategory ? "secondary" : "neutral"}
              >
                <Layers class="h-4 w-4" />
                <span class="hidden sm:inline">All Categories</span>
              </Badge>
            </a>
          </div>

          {/* Scrollable Categories */}
          <div class="scrollbar-hide relative flex-1 overflow-x-auto">
            <ul
              class="flex w-max gap-2 px-1 py-0.5 md:gap-3"
              role="list"
              aria-label="Categories"
            >
              {categories.map(({ name, count, slug }) => {
                const isActive =
                  activeCategory && slugify(activeCategory) === slug;

                return (
                  <li class="flex-shrink-0" key={slug}>
                    <a
                      href={`/blog/categories/${slug}`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <Badge
                        size="lg"
                        class={cn(
                          "text-xs",
                          !isActive && "bg-base-200/40 text-base-content/80",
                        )}
                        variant={isActive ? "secondary" : "neutral"}
                      >
                        <span class="capitalize">{name}</span>
                        {count !== undefined && (
                          <span class="opacity-60">{count}</span>
                        )}
                      </Badge>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* All Tags */}
          <div class="flex-shrink-0">
            <a href="/blog/tags">
              <Badge size="lg" class="text-xs" variant="neutral">
                <Tag class="h-4 w-4" />
                <span class="hidden sm:inline">All Tags</span>
              </Badge>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
