"use client";

import { Search, X } from "lucide-react";
import type React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type SearchFilterProps = {
  searchInput: string;
  onSearchInputChange: (nextValue: string) => void;
  onSearch: () => void;
  onClear: () => void;
};

export function SearchFilter({
  searchInput,
  onSearchInputChange,
  onSearch,
  onClear,
}: SearchFilterProps) {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      onSearch();
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <div className="relative flex-1">
        <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
        <Input
          placeholder="Search products..."
          value={searchInput}
          onChange={(e) => onSearchInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="pr-10 pl-9"
        />
        {searchInput && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-1/2 right-1 h-7 w-7 -translate-y-1/2"
            onClick={onClear}
            aria-label="Clear search"
            type="button"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      <Button onClick={onSearch} className="w-full sm:w-auto" type="button">
        <Search className="mr-2 h-4 w-4" />
        Search
      </Button>
    </div>
  );
}
