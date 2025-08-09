// stores/searchSignal.ts
import { signal } from "@preact/signals";

// 🔍 Live value as the user types
export const searchQuery = signal("");

// ✅ Finalized query for actual search execution
export const committedQuery = signal("");

// 🔄 Indicates search is loading
export const searchLoading = signal(false);

// 🔢 Number of search results or hits
export const searchCount = signal(0);

// 🎯 Active search type filter
export const searchType = signal<"courses" | "tools" | "themes" | "">("");