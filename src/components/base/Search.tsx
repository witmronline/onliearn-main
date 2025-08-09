import { useState, useEffect } from "preact/hooks";
import { createPortal } from "preact/compat";
import { cnWith } from "@utils";

import useSearch from "@/hooks/useSearch";
import Input from "./Input";
// import { Search as SearchIcon } from "lucide-preact";

export default function Search({ ...props }) {
  const [query, setQuery] = useState("");
  const [overlayOpen, setOverlayOpen] = useState(false);

  const { items: results, loading } = useSearch({
    query,
    type: "blogs",
  });

  // Keyboard shortcuts (⌘K to open, Esc to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOverlayOpen(true);
      }
      if (e.key === "Escape") {
        setOverlayOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.classList.toggle("overflow-hidden", overlayOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("overflow-hidden");
    };
  }, [overlayOpen]);

  const onChange = (e: any) => {
    const value = e.target.value;
    setQuery(value);
    if (!overlayOpen && value.trim() !== "") {
      setOverlayOpen(true);
    }
  };

  const overlay = (
    <div
      className="bg-base-300/90 fixed inset-0 z-[100000] flex items-center justify-center px-4 backdrop-blur-sm sm:px-6 lg:px-8"
      onClick={() => setOverlayOpen(false)}
    >
      <div
        className="bg-base-100 relative h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl shadow-2xl transition"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 sm:px-10">
          <h2 className="text-base-content text-lg font-semibold">Search</h2>
          <div className="text-base-content/50 flex items-center gap-2 text-sm">
            <kbd className="kbd kbd-sm">Esc</kbd>
            <span className="hidden sm:inline">to close</span>
            <button
              onClick={() => setOverlayOpen(false)}
              className="hover:text-error transition focus:outline-none"
              aria-label="Close search"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="mb-6 px-6 sm:px-10">
          <Input
            showButton={false}
            placeholder="Search blog posts..."
            autoFocus
            value={query}
            onInput={(e) => setQuery(e.target.value)}
            className="w-full max-w-full"
          />
        </div>

        {/* Results */}
        <div className="scrollbar-thin scrollbar-thumb-base-content/30 h-[calc(90vh-9rem)] overflow-y-auto px-6 pb-10 sm:px-10">
          {loading ? (
            <p className="text-base-content/50 text-sm">Searching...</p>
          ) : results.length > 0 ? (
            <ul className="space-y-4">
              {results.map((post) => (
                <li key={post.slug}>
                  <a
                    href={`/blog/${post.slug}`}
                    className="group bg-base-200 hover:border-accent flex flex-col gap-4 rounded-xl border border-transparent p-4 transition hover:shadow-md sm:flex-row"
                  >
                    {post.image && (
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-24 w-full rounded-md object-cover sm:w-40"
                        loading="lazy"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="text-base-content group-hover:text-accent text-lg font-semibold">
                        {post.title}
                      </h3>
                      {post.description && (
                        <p className="text-base-content/60 mt-1 line-clamp-2 text-sm">
                          {post.description}
                        </p>
                      )}
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-base-content/50 text-base">No results found.</p>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div
        class={cnWith({
          base: ["relative w-full"],
          override: [props.className, props.class],
        })}
        {...props}
      >
        <Input
        variant={"neutral"}
          onChange={onChange}
          showButton={false}
          className="px-2"
          placeholder="Search blog posts..."
          onInput={(e) => setQuery(e.target.value)}
        >
          <kbd class="kbd kbd-sm">⌘</kbd>
          <kbd class="kbd kbd-sm">K</kbd>
        </Input>
      </div>

      {overlayOpen && createPortal(overlay, document.body)}
    </>
  );
}
