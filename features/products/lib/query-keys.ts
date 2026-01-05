import type {
  PaginationParams,
  ProductFilters,
} from "@/features/products/types/product";

export const productKeys = {
  all: ["products"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  list: (filters?: ProductFilters, pagination?: PaginationParams) =>
    ["products", filters, pagination] as const,
  details: () => [...productKeys.all, "detail"] as const,
  detail: (id: number | string) => [...productKeys.details(), id] as const,
  categories: () => ["categories"] as const,
} as const;
