export type Size = "sm" | "md" | "lg";

export type Variant =
  | "primary"
  | "secondary"
  | "accent"
  | "neutral"
  | "outline"
  | "ghost";

export type ComponentVariants = "button" | "input";

export const variantMap: Record<ComponentVariants, Record<Variant, string>> = {
  button: {
    primary: "bg-primary text-primary-content hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-content hover:bg-secondary/90",
    accent: "bg-accent text-accent-content hover:bg-accent/90",
    neutral:
      "bg-base-200 text-base-content border border-base-300 hover:bg-base-300 hover:border-base-content",
    outline:
      "border border-base-content text-base-content bg-transparent hover:bg-base-200 hover:text-base-content",
    ghost: "bg-transparent text-base-content hover:bg-base-100",
  },
  input: {
    primary: "ring-primary/40 ring-2",
    secondary: "ring-secondary/50 ring-2",
    accent: "ring-accent/70 ring-2",
    neutral:
      "ring-base-300/70 ring-2",
    outline:
      "ring-base-200-content/70 ring-2",
    ghost: "ring-base-100 ring-2",
  },
};

export const sizeMap: Record<Size, string> = {
  sm: "text-xs px-3 py-1.5",
  md: "text-sm px-4 py-2",
  lg: "text-md px-5 py-2.5",
};
