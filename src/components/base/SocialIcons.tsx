import { CheckCircle2, X } from "lucide-preact";

import { cnWith, cn } from "@/utils";

interface SocialItem {
  label: string;
  icon: string; // URL or inline image src
  href?: string;
  alt: string;
  action?: "copy-url";
}

export interface Props {
  items: SocialItem[];
  class: string;
}

export default function SocialIcons({ items, class: className }: Props) {
  return (
    <div
      class={cn([
        "text-base-content/80 flex flex-wrap items-center justify-between gap-2 md:gap-2.5",
        className,
      ])}
    >
      {items.map((item) => {
        const base =
          "relative group w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-base-100/50 hover:bg-accent hover:text-accent-content transition duration-200 ease-in-out backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-accent/50";

        const tooltip = (
          <span class="bg-base-200 text-base-content/80 pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 scale-90 rounded px-2 py-0.5 text-xs opacity-0 shadow transition duration-200 ease-in-out group-hover:scale-100 group-hover:opacity-100">
            {item.label}
          </span>
        );

        const icon = (
          <img
            src={item.icon}
            alt={item.alt}
            class="h-5 w-5"
            loading="lazy"
            decoding="async"
          />
        );

        return item.action === "copy-url" ? (
          <button
            type="button"
            class={base}
            aria-label={item.label}
            data-action="copy-url"
          >
            {tooltip}
            {icon}
          </button>
        ) : (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            class={base}
            aria-label={item.alt}
          >
            {tooltip}
            {icon}
          </a>
        );
      })}

      {/* Fallback icons for copy-url feedback */}
      <div id="icons" class="hidden">
        <span id="icon-check" aria-hidden="true">
          <CheckCircle2 />
        </span>
        <span id="icon-x" aria-hidden="true">
          <X />
        </span>
      </div>
    </div>
  );
}

{
  /* <script type="module">
  document.addEventListener("DOMContentLoaded", () => {
    const copyBtn = document.querySelector('[data-action="copy-url"]');
    const iconCheck = document.getElementById("icon-check")?.innerHTML;
    const iconX = document.getElementById("icon-x")?.innerHTML;
    const originalHTML = copyBtn?.innerHTML;

    if (!copyBtn || !iconCheck || !iconX) return;

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        copyBtn.innerHTML = iconCheck;
      } catch {
        copyBtn.innerHTML = iconX;
      }

      setTimeout(() => {
        copyBtn.innerHTML = originalHTML;
      }, 1500);
    });
  });
</script> */
}
