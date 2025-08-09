import { cnWith } from "@/utils";

export interface Props {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  align?: string;
  class?: string;
   [key: string]: any; // Allow additional properties
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  class: className = "",
  ...rest
}: Props) {
  const isCentered = align === "center";

  return (
    <div
      class={cnWith({
        semantic: [],
        extra: [
          "mx-auto mb-14 max-w-3xl",
          isCentered ? "text-center" : "text-left",
          className,
          rest?.["class:list"],
        ].filter(Boolean),
      })}
    >
      {eyebrow && (
        <p class="text-primary mb-2 text-sm font-semibold tracking-widest uppercase">
          {eyebrow}
        </p>
      )}

      <h2 class="text-base-content mb-2 text-3xl font-extrabold tracking-tight md:text-4xl">
        {title}
      </h2>

      {subtitle && (
        <p class="text-base-content/70 text-lg leading-relaxed md:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
