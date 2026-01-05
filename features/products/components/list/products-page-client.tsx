"use client";

import { useProductsPage } from "@/features/products/hooks";
import type { ProductFilters } from "@/features/products/types/product";

import { ErrorState } from "./error-state";
import { FiltersSection } from "./filters-section";
import { Pagination } from "./pagination";
import { ProductList } from "./product-list";
import { ProductStats } from "./product-stats";

type ProductsPageClientProps = {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  initialFilters: ProductFilters;
};

export function ProductsPageClient({
  currentPage,
  totalPages,
  itemsPerPage,
  initialFilters,
}: ProductsPageClientProps) {
  const {
    data,
    isLoading,
    error,
    totalPages: computedTotalPages,
    currentPage: activePage,
    itemsPerPage: pageSize,
    setCurrentPage,
  } = useProductsPage({
    initialFilters,
    initialPage: currentPage,
    itemsPerPage,
  });

  if (error || !data) {
    return <ErrorState />;
  }

  const resolvedTotalPages = computedTotalPages ?? totalPages;

  return (
    <>
      <FiltersSection />
      <ProductStats
        currentPage={activePage}
        itemsPerPage={pageSize}
        total={data.total}
      />
      <ProductList products={data.products} isLoading={isLoading} />
      {data.total > pageSize && (
        <div className="mt-8">
          <Pagination
            currentPage={activePage}
            totalPages={resolvedTotalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </>
  );
}
