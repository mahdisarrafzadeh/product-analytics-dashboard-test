"use client";

import { useQuery } from "@tanstack/react-query";

import { productKeys } from "@/features/products/lib";
import { productService } from "@/features/products/services/product-service";
import type {
  PaginationParams,
  ProductFilters,
} from "@/features/products/types/product";

export function useProducts(
  filters?: ProductFilters,
  pagination?: PaginationParams,
) {
  return useQuery({
    queryKey: productKeys.list(filters, pagination),
    queryFn: () => productService.getProducts(filters, pagination),
    placeholderData: (previousData) => previousData,
  });
}

export function useProduct(id: number | string) {
  const resolvedId =
    typeof id === "string" ? Number.parseInt(id, 10) : Number(id);

  const isEnabled = Number.isFinite(resolvedId) && resolvedId > 0;

  return useQuery({
    queryKey: productKeys.detail(resolvedId),
    queryFn: () => productService.getProductById(resolvedId),
    enabled: isEnabled,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: () => productService.getCategoryList(),
    staleTime: 5 * 60 * 1000,
  });
}
