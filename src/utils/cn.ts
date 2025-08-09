// utils/cn.ts
import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Extend tailwind-merge to support DaisyUI & common utility classes
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      rounded: [
        "rounded",
        "rounded-none",
        "rounded-sm",
        "rounded-md",
        "rounded-lg",
        "rounded-xl",
        "rounded-2xl",
        "rounded-3xl",
        "rounded-full",
        "rounded-box",
        "rounded-btn",
      ],
      shadow: [
        "shadow",
        "shadow-sm",
        "shadow-md",
        "shadow-lg",
        "shadow-xl",
        "shadow-2xl",
        "shadow-inner",
      ],
    },
  },
});

// Base className combiner
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs));
}
