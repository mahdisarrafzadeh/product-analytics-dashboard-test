"use client";

import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProductFilters } from "@/features/products/types/product";

type ActiveFiltersProps = {
  filters: ProductFilters;
  selectedCategory: string | null;
  onClearSearch: () => void;
  onClearCategory: () => void;
};

export function ActiveFilters({
  filters,
  selectedCategory,
  onClearSearch,
  onClearCategory,
}: ActiveFiltersProps) {
  if (!filters.search && !selectedCategory) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {filters.search && (
        <Badge variant="secondary" className="py-1 pr-1 pl-3">
          Search: {filters.search}
          <Button
            variant="ghost"
            size="icon"
            className="ml-2 h-4 w-4"
            onClick={onClearSearch}
            aria-label="Clear search filter"
            type="button"
          >
            <X className="h-3 w-3" />
          </Button>
        </Badge>
      )}
      {selectedCategory && (
        <Badge variant="secondary" className="py-1 pr-1 pl-3">
          Category: {selectedCategory}
          <Button
            variant="ghost"
            size="icon"
            className="ml-2 h-4 w-4"
            onClick={onClearCategory}
            aria-label="Clear category filter"
            type="button"
          >
            <X className="h-3 w-3" />
          </Button>
        </Badge>
      )}
    </div>
  );
}
