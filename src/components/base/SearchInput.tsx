import Button from "./Button";
import { cn } from "@utils";
import { Loader2 } from "lucide-preact"; // Optional: Replace with your spinner icon

type SearchSize = "sm" | "md" | "lg";

type SearchInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> & {
  size?: SearchSize;
  className?: string;
  loading: boolean;
  wrapperClassName?: string;
  buttonLabel?: string;
  showButton?: boolean;
  onButtonClick?: () => void;
  children?: React.ReactNode;
};

const sizeClasses: Record<SearchSize> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-5 py-3 text-lg",
};

export default function SearchInput({
  size = "md",
  className,
  wrapperClassName,
  buttonLabel = "Search",
  loading = false,
  showButton = true,
  onButtonClick,
  children,
  ...props
}: SearchInputProps) {
  const classes = sizeClasses[size] ?? sizeClasses["md"];

  return (
    <div
      className={cn(
        "bg-base-200/60 flex w-full max-w-md items-center rounded-3xl",
        "focus-within:ring-primary/70 transition-all duration-150 focus-within:ring-2",
        "overflow-hidden",
        classes.wrapper,
        wrapperClassName,
      )}
    >
      <input
        type="search"
        placeholder="Search..."
        autoComplete="off"
        aria-label="Search"
        aria-busy={loading}
        aria-live="polite"
        className={cn(
          "text-base-content placeholder:text-base-content/50 w-full bg-transparent focus:outline-none",
          classes.input,
          className,
        )}
        {...props}
      />

      {children && (
        <div
          className={cn(
            "text-base-content/50 flex items-center",
            classes.shortcut,
          )}
        >
          {children}
        </div>
      )}

      {showButton && (
        <Button
          type="button"
          onClick={onButtonClick}
          disabled={loading}
          aria-label={buttonLabel}
          className={cn(
            "btn btn-primary relative flex items-center gap-2 rounded-3xl capitalize transition-opacity",
            classes.button,
            loading && "cursor-not-allowed opacity-70",
          )}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Loading</span>
            </>
          ) : (
            buttonLabel
          )}
        </Button>
      )}
    </div>
  );
}
