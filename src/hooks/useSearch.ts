import { useEffect, useRef, useState } from "preact/hooks";
import lodash from "lodash";
const { debounce } = lodash;
import siteConfig from "site.config";

type SearchItem = Record<string, any>;

interface UseSearchParams {
  query?: string;
  type?: string;
  pageLimit?: number;
}

interface UseSearchResult {
  items: SearchItem[];
  hasMore: boolean;
  loading: boolean;
  error: string | null;
  loadMore: () => void;
  refetch: () => void;
}

export default function useSearch({
  query = "",
  type = "",
  pageLimit,
}: UseSearchParams): UseSearchResult {
  const LIMIT = pageLimit ?? siteConfig.pagination.resources;

  const [items, setItems] = useState<SearchItem[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedRef = useRef<ReturnType<typeof debounce>>();

  const fetchResults = async (isInitial = false) => {
    if (loading) return;

    try {
      const currentOffset = isInitial ? 0 : offset;
      const params = new URLSearchParams({
        type,
        limit: LIMIT.toString(),
        offset: currentOffset.toString(),
      });

      if (query.trim()) {
        params.set("search", query.trim());
      }

      setLoading(true);
      const res = await fetch(`/api/search?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data?.message || "Search failed");

      const newItems: SearchItem[] = data.items ?? [];
      setItems(isInitial ? newItems : [...items, ...newItems]);
      setOffset(currentOffset + newItems.length);
      setHasMore(newItems.length === LIMIT);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  // Effect: re-fetch when query/type changes
  useEffect(() => {
    setItems([]);
    setOffset(0);
    setHasMore(true);
    setError(null);

    debouncedRef.current?.cancel();
    debouncedRef.current = debounce(() => fetchResults(true), 350);
    debouncedRef.current();

    return () => {
      debouncedRef.current?.cancel();
    };
  }, [query, type]);

  const loadMore = () => {
    if (hasMore && !loading) fetchResults();
  };

  return {
    items,
    hasMore,
    loading,
    error,
    loadMore,
    refetch: () => fetchResults(true),
  };
}
