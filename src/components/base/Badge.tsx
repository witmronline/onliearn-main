// utils
import { cn } from "@utils";

// Props
export interface Props
  extends Omit<JSX.IntrinsicElements["span"], "size" | "class"> {
  variant?:
    | "primary"
    | "secondary"
    | "neutral"
    | "accent"
    | "success"
    | "warning"
    | "info"
    | "error"
    | "ghost"
    | "outline"
    | `outline-${string}`;
  size?: "sm" | "md" | "lg";
  pill?: boolean;
  class?: string;
  className?: string;
  children?: any;
}

export default function Badge({
  variant = "primary",
  size = "md",
  pill = false,
  class: _class,
  className,
  children,
  ...props
}: Props) {
  const isOutline = variant.startsWith("outline");
  const outlineColor =
    isOutline && variant !== "outline" ? variant.replace("outline-", "") : null;

  // Color Variants
  const variantMap: Record<string, string> = {
    primary: "bg-primary/90 text-primary-content",
    secondary: "bg-secondary/80 text-secondary-content",
    neutral: "bg-base-200/50 text-base-content/80 border border-base-300",
    accent: "bg-accent/80 text-accent-content",
    success: "bg-success/90 text-success-content",
    warning: "bg-warning/90 text-warning-content",
    info: "bg-info/90 text-info-content",
    error: "bg-error/90 text-error-content",
    ghost: "bg-transparent text-base-content",
    outline: "border border-base-content/30 text-base-content bg-base-100/60",
  };

  if (outlineColor) {
    variantMap[variant] =
      `border border-${outlineColor}/40 text-${outlineColor} bg-${outlineColor}/5`;
  }

  // Size Variants
  const sizeMap: Record<NonNullable<Props["size"]>, string> = {
    sm: "text-xs px-2.5 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };

  const baseStyle =
    "inline-flex items-center gap-2 font-medium select-none whitespace-nowrap transition duration-200 ease-in-out shadow-sm hover:brightness-105 backdrop-blur-sm";

  return (
    <span
      class={cn([
        baseStyle,
        variantMap[variant] || variantMap["primary"],
        sizeMap[size],
        pill ? "rounded-full" : "rounded-xl",
        _class,
        className,
      ])}
      {...props}
    >
      {children}
    </span>
  );
}
