import { useMemo } from "preact/hooks";
import Button from "./Button";
import { Loader2, Search, Mail } from "lucide-preact";
import { cn } from "@/utils";

type SearchInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> & {
  size?: "sm" | "md" | "lg";
  type: "search" | "email";
  className?: string;
  loading?: boolean;
  buttonLabel?: string;
  showButton?: boolean;
  buttonType?: "button" | "reset" | "submit";
  onButtonClick?: () => void;
};

export default function PremiumInput({
  type = "search",
  size = "md",
  className,
  onButtonClick,
  loading = false,
  showButton = true,
  buttonType = "button",
  buttonLabel,
  ...props
}: SearchInputProps) {
  const Icon = useMemo(() => (type === "email" ? Mail : Search), [type]);
  const computedLabel = buttonLabel || (type === "email" ? "Subscribe" : "Search");

  const sizeClasses =
    size === "sm"
      ? "text-sm px-3 py-1"
      : size === "lg"
      ? "text-lg px-5 py-3"
      : "text-base px-4 py-2";

  return (
    <div
      className={cn(
        "mx-auto flex max-w-lg w-full items-center gap-2 rounded-full",
        "bg-gradient-to-br from-base-100 to-base-200 dark:from-base-200 dark:to-base-300",
        "px-3 py-1 shadow-sm ring-1 ring-base-300/70 dark:ring-base-700/70",
        "transition-all duration-300 hover:shadow-md focus-within:shadow-lg",
        "focus-within:ring-primary/70",
        className
      )}
    >
      <Icon className="text-base-content/60 h-5 w-5 flex-shrink-0" />

      <input
        type={type}
        autoComplete={type === "email" ? "email" : "off"}
        aria-busy={loading}
        aria-live="polite"
        placeholder={type === "email" ? "Enter your email" : "Search..."}
        className={cn(
          "placeholder:text-base-content/50 w-full bg-transparent text-base-content focus:outline-none",
          sizeClasses
        )}
        {...props}
      />

      {showButton && (
        <Button
          size={size}
          type={buttonType}
          addEffect
          onClick={onButtonClick}
          aria-label={computedLabel}
          class={cn(
            "shrink-0 rounded-full px-5 font-medium",
            "bg-primary text-primary-content hover:bg-primary/90",
            "transition-colors duration-200"
          )}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              {computedLabel}
            </span>
          ) : (
            computedLabel
          )}
        </Button>
      )}
    </div>
  );
}
