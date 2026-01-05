"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { useProductStore } from "@/features/products/store/use-product-store";
import type { ProductFilters } from "@/features/products/types/product";

import { useProducts } from "./use-products";

type UseProductsPageOptions = {
  initialFilters: ProductFilters;
  initialPage: number;
  itemsPerPage: number;
};

export function useProductsPage({
  initialFilters,
  initialPage,
  itemsPerPage,
}: UseProductsPageOptions) {
  const {
    filters,
    currentPage,
    itemsPerPage: storeItemsPerPage,
    setCurrentPage,
    setFilters,
    setSelectedCategory,
    setItemsPerPage,
  } = useProductStore();
  const searchParams = useSearchParams();
  const router = useRouter();
  const isInitialized = useRef(false);

  useEffect(() => {
    if (!isInitialized.current) {
      const search = searchParams.get("search");
      const category = searchParams.get("category");
      const sortBy = searchParams.get("sortBy");
      const sortOrder = searchParams.get("sortOrder");
      const page = searchParams.get("page");

      const resolvedFilters: ProductFilters = {
        ...initialFilters,
        search: search ?? initialFilters.search ?? "",
        category: category ?? initialFilters.category,
        sortBy:
          (sortBy as ProductFilters["sortBy"]) ??
          initialFilters.sortBy ??
          "title",
        sortOrder:
          (sortOrder as ProductFilters["sortOrder"]) ??
          initialFilters.sortOrder ??
          "asc",
      };

      const resolvedPage =
        page !== null ? Number.parseInt(page, 10) || initialPage : initialPage;

      setFilters(resolvedFilters);
      setSelectedCategory(resolvedFilters.category ?? null);
      setCurrentPage(resolvedPage);
      setItemsPerPage(itemsPerPage);
      isInitialized.current = true;
    }
  }, [
    searchParams,
    setFilters,
    setSelectedCategory,
    setCurrentPage,
    setItemsPerPage,
    initialFilters,
    initialPage,
    itemsPerPage,
  ]);

  useEffect(() => {
    const params = new URLSearchParams();

    if (filters.search) params.set("search", filters.search);
    if (filters.category) params.set("category", filters.category);
    if (filters.sortBy) params.set("sortBy", filters.sortBy);
    if (filters.sortOrder) params.set("sortOrder", filters.sortOrder);
    if (currentPage > 1) params.set("page", currentPage.toString());

    const queryString = params.toString();
    const newUrl = queryString ? `/products?${queryString}` : "/products";

    router.replace(newUrl, { scroll: false });
  }, [filters, currentPage, router]);

  const { data, isLoading, error } = useProducts(filters, {
    page: currentPage,
    limit: storeItemsPerPage,
  });

  const totalPages = data
    ? Math.ceil(data.total / storeItemsPerPage)
    : undefined;

  return {
    data,
    isLoading,
    error,
    totalPages,
    currentPage,
    itemsPerPage: storeItemsPerPage,
    setCurrentPage,
  };
}
