"use client";

import { useState } from "react";

import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ActiveFilters } from "@/features/products/components/list/filters/active-filters";
import { CategoryFilter } from "@/features/products/components/list/filters/category-filter";
import { SearchFilter } from "@/features/products/components/list/filters/search-filter";
import { SortFilter } from "@/features/products/components/list/filters/sort-filter";
import { useCategories } from "@/features/products/hooks/use-products";
import { useProductStore } from "@/features/products/store/use-product-store";
import type { ProductFilters as ProductFiltersType } from "@/features/products/types/product";

export function ProductFilters() {
  const {
    filters,
    setFilters,
    selectedCategory,
    setSelectedCategory,
    resetFilters,
  } = useProductStore();
  const { data: categories } = useCategories();
  const [searchInput, setSearchInput] = useState(() => filters.search ?? "");

  const handleSearch = () => {
    setFilters({ search: searchInput });
  };

  const handleClearSearch = () => {
    setSearchInput("");
    setFilters({ search: "" });
  };

  const handleClearAll = () => {
    resetFilters();
    setSearchInput("");
  };

  const sortBy = (filters.sortBy ?? "title") as NonNullable<
    ProductFiltersType["sortBy"]
  >;
  const sortOrder = (filters.sortOrder ?? "asc") as NonNullable<
    ProductFiltersType["sortOrder"]
  >;

  return (
    <div className="space-y-4">
      <SearchFilter
        searchInput={searchInput}
        onSearchInputChange={setSearchInput}
        onSearch={handleSearch}
        onClear={handleClearSearch}
      />

      <div className="flex flex-wrap gap-4">
        <CategoryFilter
          categories={categories ?? []}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <SortFilter
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortChange={(next) => setFilters(next)}
        />

        <Button variant="outline" onClick={handleClearAll} type="button">
          <X className="mr-2 h-4 w-4" />
          Clear Filters
        </Button>
      </div>

      <ActiveFilters
        filters={filters}
        selectedCategory={selectedCategory}
        onClearSearch={handleClearSearch}
        onClearCategory={() => setSelectedCategory(null)}
      />
    </div>
  );
}
