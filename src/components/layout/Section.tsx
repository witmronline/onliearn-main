export interface Props {
  spacing: boolean;
}

export default function Section({ spacing = true, ...rest }: Props) {
  // Get the class string or fallback to empty
  const className = rest.class ?? "";

  // Regex detects Tailwind padding or margin classes (e.g., p-4, px-8, md:py-16)
  const hasSpacing = /\b(p[trblxy]?|m[trblxy]?):?-?\d+[a-z]?\b/.test(className);

  // If spacing is true and no spacing is found, apply py-16
  const finalClass =
    `${className} ${spacing && !hasSpacing ? "py-16" : ""}`.trim();

  return (
    <section class={finalClass} {...rest}>
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <slot />
      </div>
    </section>
  );
}
