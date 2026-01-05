import type { ProductFilters } from "@/features/products/types/product";

export type SearchParams = Record<string, string | string[] | undefined>;

export function parseProductFilters(
  searchParams?: SearchParams,
): ProductFilters {
  const safeString = (value?: string | string[]) =>
    typeof value === "string" ? value : undefined;

  const sortByParam = safeString(searchParams?.sortBy);
  const sortOrderParam = safeString(searchParams?.sortOrder);

  const sortBy: ProductFilters["sortBy"] =
    sortByParam === "price" || sortByParam === "rating" ? sortByParam : "title";

  const sortOrder: ProductFilters["sortOrder"] =
    sortOrderParam === "desc" ? "desc" : "asc";

  return {
    search: safeString(searchParams?.search) || "",
    category: safeString(searchParams?.category),
    sortBy,
    sortOrder,
  };
}

export function parseProductPage(searchParams?: SearchParams) {
  const pageParam = searchParams?.page;
  const pageValue =
    typeof pageParam === "string" ? Number.parseInt(pageParam, 10) : NaN;
  return Number.isNaN(pageValue) || pageValue < 1 ? 1 : pageValue;
}
