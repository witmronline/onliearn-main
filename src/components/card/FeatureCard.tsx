import { ExternalLink } from "lucide-preact";
import { tv } from "tailwind-variants";
import { cn } from "@utils";

export interface FeatureCardProps {
  variant: "row" | "grid" | undefined;
  image: string;
  title: string;
  description: string;
  href: string;
  badge: string;
  reverse: boolean;
  className: string;
}

export default function FeatureCard({
  variant = "row",
  image,
  title,
  description,
  href,
  badge,
  reverse = false,
  className = "",
}: FeatureCardProps) {
  const cardVariants = tv({
    base: "group w-full items-start gap-6 transition-all duration-300 md:gap-8",
    variants: {
      variant: {
        row: "grid max-w-7xl md:grid-cols-2",
        grid: "text-center transition-transform hover:-translate-y-1 hover:shadow-md",
      },
    },
    defaultVariants: {
      variant: "row",
    },
  });

  const isRow = variant === "row";
  const cardClass = cn(
    cardVariants({ variant }),
    reverse && isRow && "md:[&>*:first-child]:order-2",
    className,
  );
  const imageContainerClass = cn(
    "relative overflow-hidden rounded-xl shadow-md",
    isRow ? "aspect-video w-full" : "bg-base-200 aspect-video",
  );
  const titleClass = cn(
    "text-base-content font-semibold tracking-tight",
    isRow ? "text-xl md:text-2xl" : "text-lg",
  );
  const descClass = cn(
    "text-base-content/70 leading-relaxed",
    isRow ? "text-sm md:text-base" : "text-sm",
  );

  return (
    <div class={cardClass}>
      {/* <!-- Image --> */}
      <div class={imageContainerClass}>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            <img
              src={image}
              alt={title}
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </a>
        ) : image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            class="h-full w-full object-cover"
          />
        ) : (
          <div class="text-base-content/60 flex h-full items-center justify-center text-sm">
            No thumbnail
          </div>
        )}

        {badge && (
          <span class="bg-primary text-primary-content absolute top-2 left-2 z-20 rounded-full px-2 py-0.5 text-xs font-semibold shadow-md backdrop-blur-sm">
            {badge}
          </span>
        )}
      </div>

      {/* <!-- Content --> */}
      <div class={cn("w-full space-y-3", isRow && "py-2")}>
        <h3 class={cn(titleClass, "hover:text-primary transition-colors")}>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              class="no-underline"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        {description && <p class={descClass}>{description}</p>}

        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            class={cn(
              "bg-primary text-primary-content hover:bg-primary/90 inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium shadow transition",
              isRow ? "mt-2" : "mt-3 justify-center",
            )}
          >
            Visit Page
            <ExternalLink class="size-4" />
          </a>
        )}
      </div>
    </div>
  );
}
