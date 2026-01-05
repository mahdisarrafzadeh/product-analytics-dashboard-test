"use client";

import { create } from "zustand";
import { devtools } from "zustand/middleware";

import { ProductFilters } from "@/features/products/types/product";

interface ProductState {
  filters: ProductFilters;
  currentPage: number;
  itemsPerPage: number;
  selectedCategory: string | null;
  setFilters: (filters: Partial<ProductFilters>) => void;
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  setSelectedCategory: (category: string | null) => void;
  resetFilters: () => void;
}

const initialFilters: ProductFilters = {
  search: "",
  sortBy: "title",
  sortOrder: "asc",
};

export const useProductStore = create<ProductState>()(
  devtools(
    (set) => ({
      filters: initialFilters,
      currentPage: 1,
      itemsPerPage: 12,
      selectedCategory: null,

      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
          currentPage: 1,
        })),

      setCurrentPage: (page) => set({ currentPage: page }),

      setItemsPerPage: (items) => set({ itemsPerPage: items, currentPage: 1 }),

      setSelectedCategory: (category) =>
        set((state) => ({
          selectedCategory: category,
          filters: { ...state.filters, category: category || undefined },
          currentPage: 1,
        })),

      resetFilters: () =>
        set({
          filters: initialFilters,
          currentPage: 1,
          selectedCategory: null,
        }),
    }),
    {
      name: "product-store",
    },
  ),
);
