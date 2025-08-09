import { cn } from "@utils";
import Button from "./Button";
import { ChevronsLeft, ChevronsRight } from "lucide-preact";

interface Page {
  currentPage: number;
  lastPage: number;
  url: {
    first?: string;
    prev?: string;
    next?: string;
    last?: string;
  };
}

export interface Props {
  page: Page;
  class?: string;
}

export default function Pagination({
  page,
  class: className,
  ...props
}: Props) {
  const buttonBase = "px-4 py-2.5 sm:px-6 xl:px-8";
  const navBase = cn([
    "flex justify-center items-center gap-2 text-sm sm:text-base select-none",
    "mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8",
  ]);

  const renderLink = (
    href: string | undefined,
    label: string,
    icon: JSX.Element,
    isStart = false,
  ) => {
    return href ? (
      <a href={href} aria-label={`${label} page`}>
        <Button variant="secondary" class={cn(buttonBase, "capitalize")}>
          {isStart ? icon : <span class="hidden sm:inline">{label}</span>}
          {isStart ? <span class="hidden sm:inline">{label}</span> : icon}
        </Button>
      </a>
    ) : (
      <span aria-disabled="true" tabIndex={-1}>
        <Button
          variant="secondary"
          disabled
          class={cn(buttonBase, "capitalize")}
        >
          {isStart ? icon : <span class="hidden sm:inline">{label}</span>}
          {isStart ? <span class="hidden sm:inline">{label}</span> : icon}
        </Button>
      </span>
    );
  };

  return (
    <nav
      class={cn(navBase, className)}
      role="navigation"
      aria-label="Pagination"
      {...props}
    >
      {renderLink(
        page.url.first,
        "First",
        <ChevronsLeft class="size-4 sm:hidden" />,
        true,
      )}
      {renderLink(
        page.url.prev,
        "Previous",
        <ChevronsLeft class="size-4 sm:hidden" />,
        true,
      )}

      <span role="presentation">
        <Button
          variant="secondary"
          class={cn(buttonBase, "pointer-events-none font-semibold")}
        >
          {page.currentPage}
        </Button>
      </span>

      {renderLink(
        page.url.next,
        "Next",
        <ChevronsRight class="size-4 sm:hidden" />,
        false,
      )}
      {renderLink(
        page.url.last,
        "Last",
        <ChevronsRight class="size-4 sm:hidden" />,
        false,
      )}
    </nav>
  );
}
