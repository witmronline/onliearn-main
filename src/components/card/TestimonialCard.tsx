import Image from "../base/Image";
import { cnWith } from "@utils";

import GlowBackground from "../base/GlowBackground";
import { background } from "@/styles/presets";

export interface Props {
  quote: string;
  name: string;
  title: string;
  avatar: string;
  brandIcon?: string; // Optional brand logo image (e.g., Apple logo)
  class: string; // Class for additional styling
  [key: string]: any; // Allow additional properties
}

export default function TestimonialCard({
  quote,
  name,
  title,
  avatar,
  brandIcon,
  class: className = "",
  ...rest
}: Props) {
  return (
    <div
      class={cnWith({
        semantic: [],
        background: ["card"],
        extra: [
          "relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl p-6 shadow-lg transition-all duration-300 ease-in-out",
          className,
          rest?.["class:list"],
        ].filter(Boolean),
      })}
    >
      {/* Background Glow */}
      <GlowBackground />

      {/* Decorative Quote Mark */}
      <div class="text-primary/20 absolute top-4 left-4 font-serif text-4xl select-none">
        “
      </div>

      {/* Quote Text */}
      <blockquote class="text-muted relative z-10 mb-6 text-sm leading-relaxed italic sm:text-base">
        {quote}
      </blockquote>

      {/* Author Section */}
      <footer class="z-10 mt-auto flex items-center justify-between gap-4">
        {/* Author Info */}
        <div class="flex items-center gap-4">
          <Image
            src={avatar}
            alt={`Photo of ${name}`}
            width={48}
            height={48}
            class="border-base-300 dark:border-base-100/30 h-12 w-12 rounded-full border object-cover shadow-md"
            loading="lazy"
            decoding="async"
          />
          <div class="space-y-0.5">
            <p class="text-base-content font-semibold">{name}</p>
            <p class="text-muted text-xs">{title}</p>
          </div>
        </div>

        {/* Brand Icon Box */}
        {brandIcon && (
          <div class="bg-base-content rounded-3xl p-2">
            <Image
              src={brandIcon}
              alt="Brand"
              width={28}
              height={28}
              class="h-6 w-6 object-contain opacity-90"
              loading="lazy"
              decoding="async"
            />
          </div>
        )}
      </footer>
    </div>
  );
}
