import { ExternalLink } from "lucide-preact";
import { cn } from "@utils";
// import Container from "../layout/Container";
import Container from "@/components/layout/Container";

export default function CourseCard({
  title,
  site,
  thumbnail,
  instructor,
  duration,
  price,
  href,
  className,
}: {
  title: string;
  site: string;
  thumbnail?: string;
  instructor?: string;
  duration?: string;
  price?: string;
  href: string;
  className?: string;
}) {
  return (
    <div class={cn("group w-full", className)}>
      {/* Thumbnail */}
      <div class="relative aspect-video w-full overflow-hidden rounded-xl">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div class="text-base-content/60 flex h-full items-center justify-center text-sm">
            No thumbnail
          </div>
        )}

        {/* Site badge */}
        {site && (
          <span class="bg-base-200/80 text-base-content/70 absolute top-2 left-2 rounded-md px-2 py-[2px] text-[10px] font-medium backdrop-blur-md">
            {site}
          </span>
        )}
      </div>

      {/* Content */}
      <div class="mt-3 space-y-2 px-[2px] text-[15px] leading-snug">
        {/* <h3 class="line-clamp-2 font-semibold text-base-content tracking-tight md:text-[16px]">
          {title}
        </h3> */}
        <h3 class="text-base-content line-clamp-2 text-[15px] leading-snug font-semibold tracking-tight md:text-[17px] lg:text-[19px]">
          {title}
        </h3>

        {instructor && (
          <p class="text-base-content/60 line-clamp-1 text-xs">{instructor}</p>
        )}

        <div class="text-base-content/50 flex flex-wrap items-center gap-2 text-xs">
          {duration && <span>{duration}</span>}
          {price && (
            <span class="text-success text-[13px] font-semibold">{price}</span>
          )}
        </div>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          class="text-primary hover:text-primary-focus inline-flex items-center gap-1 text-xs font-medium transition-colors"
          aria-label={`View course: ${title}`}
        >
          View Course <ExternalLink class="h-[14px] w-[14px]" />
        </a>
      </div>
    </div>
  );
}
