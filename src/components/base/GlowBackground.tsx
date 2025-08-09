import { cnWith } from "@utils";

export interface Props {
  blurSize?: string;
  primaryGlow?: boolean;
  secondaryGlow?: boolean;
  class?: string;
  [key: string]: any; // Allow additional properties
}

export default function GlowBackground({
  blurSize = "blur-[100px]",
  primaryGlow = true,
  secondaryGlow = true,
  class: className,
  ...rest
}: Props) {
  return (
    <div
      class={cnWith({
        semantic: [],
        extra: [
          "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
          className,
          rest?.["class:list"],
        ].filter(Boolean),
      })}
      {...rest}
    >
      {primaryGlow && (
        <div
          class={`from-primary/20 via-accent/10 absolute -top-10 left-1/2 h-[200px] w-[80vw] max-w-[500px] -translate-x-1/2 rotate-12 rounded-full bg-gradient-to-tr to-transparent opacity-20 ${blurSize}`}
        />
      )}

      {secondaryGlow && (
        <div class="bg-secondary/20 absolute right-[5%] bottom-[-20%] h-[120px] w-[120px] max-w-full rounded-full opacity-10 blur-[80px]" />
      )}
    </div>
  );
}
