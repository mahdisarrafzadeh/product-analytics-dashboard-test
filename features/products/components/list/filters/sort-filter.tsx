"use client";

import { ArrowUpDown } from "lucide-react";

import { FilterSelect } from "@/components/ui/filter-select";

type SortBy = "title" | "price" | "rating";

type SortFilterProps = {
  sortBy: SortBy;
  sortOrder: "asc" | "desc";
  onSortChange: (next: { sortBy: SortBy; sortOrder: "asc" | "desc" }) => void;
};

const SORT_OPTIONS = [
  { value: "title-asc", label: "Name (A-Z)" },
  { value: "title-desc", label: "Name (Z-A)" },
  { value: "price-asc", label: "Price (Low to High)" },
  { value: "price-desc", label: "Price (High to Low)" },
  { value: "rating-asc", label: "Rating (Low to High)" },
  { value: "rating-desc", label: "Rating (High to Low)" },
] as const;

export function SortFilter({
  sortBy,
  sortOrder,
  onSortChange,
}: SortFilterProps) {
  const currentValue = `${sortBy}-${sortOrder}`;

  const handleValueChange = (value: string) => {
    const parts = value.split("-");
    if (parts.length !== 2) return;

    const [nextSortByRaw, nextSortOrderRaw] = parts;
    const nextSortBy: SortBy | null =
      nextSortByRaw === "title" ||
      nextSortByRaw === "price" ||
      nextSortByRaw === "rating"
        ? nextSortByRaw
        : null;

    const nextSortOrder: "asc" | "desc" | null =
      nextSortOrderRaw === "asc" || nextSortOrderRaw === "desc"
        ? nextSortOrderRaw
        : null;

    if (!nextSortBy || !nextSortOrder) return;

    onSortChange({ sortBy: nextSortBy, sortOrder: nextSortOrder });
  };

  return (
    <FilterSelect
      value={currentValue}
      onValueChange={handleValueChange}
      options={SORT_OPTIONS}
      placeholder="Sort by"
      icon={ArrowUpDown}
    />
  );
}
