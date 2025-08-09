import { cn } from "@utils";
import Image from "../base/Image";
import Container from "../layout/Container";
import Button from "../base/Button";

import { ExternalLink } from "lucide-preact";

type CardProps = {
  name: string;
  description: string;
  logo: string;
  tags?: string[];
  url: string;
};

export default function ToolCard({
  name,
  description,
  logo,
  tags = [],
  url,
}: CardProps) {
  const shortName = name.split(" ")[0];

  return (
    <Container
      variant="elevated"
      class={cn(
        "group flex h-full max-w-xl flex-col justify-between rounded-2xl p-5 transition-shadow hover:shadow-md",
      )}
    >
      {/* Header */}
      <div class="flex items-center gap-4">
        <img
          src={logo}
          alt={`${name} logo`}
          loading="lazy"
          class="ring-base-300 bg-base-200 group-hover:ring-accent h-12 w-12 rounded-lg object-contain ring-1 transition"
        />

        <h3 class="text-base-content group-hover:text-accent text-lg font-semibold transition-colors">
          {name}
        </h3>
      </div>

      {/* Description */}
      <p class="text-base-content/70 mt-4 text-sm leading-relaxed">
        {description}
      </p>

      {/* Tags */}
      {tags.length > 0 && (
        <div class="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Container
              key={tag}
              as="span"
              variant="badge"
              class={cn(
                "text-base-content/80 group-hover:border-accent group-hover:text-accent inline-flex h-fit w-fit items-center rounded-full border px-3 py-1 text-xs font-medium transition",
              )}
            >
              {tag}
            </Container>
          ))}
        </div>
      )}

      {/* CTA Button */}
      <a href={url} target="_blank" rel="noopener noreferrer" class="mt-6">
        <Button
          variant="primary"
          class="w-full font-medium tracking-wide transition group-hover:scale-[1.02]"
          aria-label={`Try ${shortName}`}
        >
          Try {shortName}
          <ExternalLink class="ml-2 size-4 opacity-70" />
        </Button>
      </a>
    </Container>
  );
}
