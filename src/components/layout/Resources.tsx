import { useEffect } from "preact/hooks";
import { animate, stagger } from "motion";
import useSearch from "@/hooks/useSearch";
import Container from "./Container";
import CourseCard from "../card/CourseCard";
import ToolCard from "../card/ToolCard";
import ThemeCard from "../card/ThemeCard";
import LoadMoreButton from "../base/LoadMoreButton";
import { committedQuery } from "@/store";

const CARD_COMPONENTS = {
  courses: CourseCard,
  tools: ToolCard,
  themes: ThemeCard,
} as const;

type ResourceType = keyof typeof CARD_COMPONENTS;

export default function ResourceGrid({ type }: { type: ResourceType }) {
  const { items, loading, error, hasMore, loadMore, refetch } = useSearch({
    query: committedQuery.value,
    type,
  });

  const Card = CARD_COMPONENTS[type];

  // Re-run animation when new items are appended (non-initial load)
  useEffect(() => {
    if (!loading && items.length > 0) {
      requestAnimationFrame(() => {
        animate(
          ".resource-card",
          { opacity: [0.8, 1] },
          {
            duration: 0.25,
            delay: stagger(0.04),
          },
        );
      });
    }
  }, [items, loading]);

  // Re-fetch when committedQuery changes
  useEffect(() => {
    const unsubscribe = committedQuery.subscribe(() => {
      refetch(); // Initial load with reset
    });

    return () => unsubscribe();
  }, [type]);

  const getGridClass = () => {
    switch (type) {
      case "tools":
        return "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";
      case "courses":
        return "grid gap-6 sm:grid-cols-2";
      case "themes":
        return "grid gap-6 sm:grid-cols-2 md:grid-cols-3";
      default:
        return "grid gap-6 sm:grid-cols-2";
    }
  };

  return (
    <div class="space-y-8">
      <div class={getGridClass()}>
        {items.length === 0 ? (
          <Container className="text-base-content/60 col-span-full py-12 text-center">
            {error ? (
              <>
                <h3 className="text-error text-lg font-semibold tracking-tight">
                  Something went wrong
                </h3>
                <p className="text-base-content/50 mt-2 text-sm">
                  Please try again later.
                </p>
              </>
            ) : (
              <>
                <h3 className="text-lg font-semibold tracking-tight">
                  No results found
                </h3>
                <p className="text-base-content/50 mt-2 text-sm">
                  Try adjusting your search or filters.
                </p>
              </>
            )}
          </Container>
        ) : (
          items.map((item) => (
            <div className="resource-card" key={item.id || item.title}>
              <Card {...item} />
            </div>
          ))
        )}
      </div>

      {hasMore && !error && (
        <Container class="text-center">
          <LoadMoreButton onClick={loadMore} loading={loading} />
        </Container>
      )}
    </div>
  );
}
