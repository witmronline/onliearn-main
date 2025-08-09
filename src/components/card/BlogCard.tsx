// Imports
import { cnWith, cn } from "@utils";
import Button from "@/components/base/Button";
import Image from "@/components/base/Image";
import FormattedDate from "@/components/base/FormattedDate";

// Types
interface Props {
  title: string;
  description: string;
  image: string | ImageMetadata;
  url: string;
  tags?: string[];
  readTime?: string;
  pubDate: Date;
  category?: string;
  variant?: "default" | "hero" | "compact"; // 'compact' = previously 'BlogCardAlt'
  class?: string;
  "class:list"?: string;
  [key: string]: any;
}

export default function BlogCard({
  title,
  description,
  image,
  url,
  tags = [],
  readTime,
  pubDate,
  category,
  variant = "default",
  ...props
}: Props) {
  const imageSizes =
    variant === "hero"
      ? { width: 800, height: 450 }
      : variant === "compact"
        ? { width: 600, height: 800 }
        : { width: 400, height: 225 };

  const formattedDate =
    pubDate instanceof Date
      ? pubDate.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "";

  // Compact Variant (BlogCardAlt)
  if (variant === "compact") {
    return (
      <div class="post-card flex md:block" {...props}>
        <a href={url} class="mr-3 block shrink-0 md:mr-0">
          <Image
            src={image}
            alt={title}
            height={imageSizes.height}
            width={imageSizes.width}
            class="mb-3 aspect-[16/9] h-[90px] w-[136px] rounded-md object-cover md:h-auto md:w-full"
            format="webp"
            sizes="(min-width: 1256px) calc((1130px - 60px) / 3), (min-width: 992px) calc((90vw - 60px) / 3), (min-width: 768px) calc((90vw - 30px) / 2), 90vw"
          />
        </a>

        <div>
          {tags.length > 0 && (
            <div class="text-w-blue mb-2 hidden text-sm font-semibold md:block">
              {tags.slice(0, 3).map((tag, index) => (
                <>
                  <span key={index}>{tag.toLocaleLowerCase()}</span>
                  {index < tags.length - 1 && (
                    <span class="px-1 text-gray-300">•</span>
                  )}
                </>
              ))}
            </div>
          )}

          <h3 class="mb-1">
            <a
              href={url}
              class="line-clamp-3 text-base leading-tight font-medium hover:underline hover:underline-offset-1 md:line-clamp-none md:text-lg"
            >
              {title}
            </a>
          </h3>

          <p class="text-w-dark-gray mb-2 line-clamp-2 text-sm dark:text-[#b9babf]">
            {description}
          </p>

          <div class="text-w-dark-gray flex items-center text-xs dark:text-[#b9babf]">
            {readTime && <span>{readTime}</span>}
            {readTime && <span class="px-2 text-gray-300">•</span>}
            <time dateTime={pubDate.toISOString()}>{formattedDate}</time>
          </div>
        </div>
      </div>
    );
  }

  // Default + Hero Variant
  return (
    <article
      class={cn([
        "group transition-all duration-300 hover:-translate-y-[2px] hover:brightness-105",
        [props?.class, props?.["class:list"]].filter(Boolean),
      ])}
      {...props}
    >
      <a href={url} class="block">
        <div class="bg-base-200 relative aspect-video overflow-hidden rounded-xl shadow-md">
          <Image
            src={image}
            alt={title}
            width={imageSizes.width}
            height={imageSizes.height}
            loading="lazy"
            decoding="async"
            class={cn([
              "aspect-video w-full rounded-xl object-cover",
              "transition-transform duration-300 group-hover:scale-[1.02]",
            ])}
          />

          {category && (
            <span class="bg-primary text-primary-content absolute right-2 bottom-2 rounded-full px-4 py-1 text-xs font-semibold capitalize shadow-md backdrop-blur-sm">
              {category}
            </span>
          )}
        </div>

        <div class="text-base-content/70 mt-4 mb-3 flex items-center justify-between px-1 text-xs">
          {pubDate && (
            <span class="ml-2 whitespace-nowrap">
              <FormattedDate date={pubDate} />
            </span>
          )}
        </div>

        <h3
          class={cn([
            "text-base-content line-clamp-2 max-w-prose font-semibold",
            variant === "hero" ? "text-[22px]" : "text-lg",
            "mb-2",
          ])}
        >
          {title}
        </h3>

        <p class="text-base-content/80 group-hover:text-base-content line-clamp-2 text-[15px] leading-[1.6] font-normal tracking-[0.005em] transition-colors duration-300">
          {description}
        </p>
      </a>
    </article>
  );
}
