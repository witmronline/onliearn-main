import Button from "./Button";
import { Loader2 } from "lucide-preact";

export default function LoadMoreButton({
  onClick,
  loading,
}: {
  onClick: () => void;
  loading: boolean;
}) {
  return (
    <Button
      variant="neutral"
      onClick={onClick}
      disabled={loading}
      class={`focus-visible:ring-neutral/50 mx-auto flex cursor-pointer items-center justify-center rounded-md px-4 py-2 text-sm font-medium shadow-sm focus:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50`}
    >
      {loading ? (
        <span class="text-base-content/80 flex items-center gap-2 text-sm">
          <Loader2 class="h-4 w-4 animate-spin" />
          Loading...
        </span>
      ) : (
        "Load More"
      )}
    </Button>
  );
}
