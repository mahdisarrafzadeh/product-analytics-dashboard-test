"use client";

import { useMemo } from "react";

import { Filter } from "lucide-react";

import { FilterSelect } from "@/components/ui/filter-select";

type CategoryFilterProps = {
  categories: readonly string[];
  selectedCategory: string | null;
  onCategoryChange: (nextCategory: string | null) => void;
};

export function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const options = useMemo(
    () => categories.map((category) => ({ value: category, label: category })),
    [categories],
  );

  return (
    <FilterSelect
      value={selectedCategory ?? "all"}
      onValueChange={(value) =>
        onCategoryChange(value === "all" ? null : value)
      }
      options={options}
      placeholder="All Categories"
      icon={Filter}
    />
  );
}
