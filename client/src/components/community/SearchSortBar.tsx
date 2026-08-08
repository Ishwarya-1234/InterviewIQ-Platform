import { Search, ArrowUpDown } from "lucide-react";
import type { SortOption } from "../../types/community";

interface SearchSortBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  placeholder?: string;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "latest", label: "Latest" },
  { value: "trending", label: "Trending" },
  { value: "most-discussed", label: "Most Discussed" },
];

function SearchSortBar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  placeholder = "Search community...",
}: SearchSortBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search"
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border-default bg-bg-secondary/60 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500/50 transition"
        />
      </div>

      <div className="flex items-center gap-2">
        <ArrowUpDown className="w-4 h-4 text-text-tertiary flex-shrink-0" />
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          aria-label="Sort posts"
          className="py-2.5 px-3 pr-8 rounded-lg border border-border-default bg-bg-secondary/60 text-body-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500/50 transition cursor-pointer"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default SearchSortBar;
