// components/SearchWrapper.tsx
import Button from "./Button";
import Input from "./Input";

import {
  searchQuery,
  committedQuery,
  searchLoading,
} from "@/store/searchSignal";
import { searchOptions } from "@/config/resources";

type Props = {
  type?: "" | "courses" | "tools" | "themes";
};

export default function SearchWrapper({ type = "" }: Props) {
  const { filters: quickSearches, subtitle: subtitleText } =
    searchOptions[type] || searchOptions[""];

  const handleSearch = () => {
    committedQuery.value = searchQuery.value;
    searchLoading.value = true;

    // Simulate loading — replace with real fetch logic
    setTimeout(() => {
      searchLoading.value = false;
    }, 1000);
  };

  const handleQuickSearch = (keyword: string) => {
    searchQuery.value = keyword;
    handleSearch();
  };

  return (
    <div className="space-y-5 text-center sm:text-start">
      <Input
        variant="secondary"
        placeholder="Search..."
        className="mx-auto max-w-md sm:mx-0"
        value={searchQuery.value}
        loading={searchLoading.value}
        onButtonClick={handleSearch}
        onInput={(e) => (searchQuery.value = e.currentTarget.value)}
      />

      <div className="sm:ml-3">
        {subtitleText && (
          <p className="text-base-content/60 text-sm">{subtitleText}</p>
        )}

        {quickSearches?.length > 0 && (
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm text-base-content/70 md:justify-start">
            {quickSearches.map((label) => (
              <Button
                key={label}
                size="sm"
                variant="outline"
                onClick={() => handleQuickSearch(label)}
              >
                {label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
