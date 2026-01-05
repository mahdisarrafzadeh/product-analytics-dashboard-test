import { HydrationBoundary } from "@tanstack/react-query";

import { PageHeader } from "@/features/products/components/list";
import { ProductsPageClient } from "@/features/products/components/list/products-page-client";
import { productKeys } from "@/features/products/lib";
import {
  parseProductFilters,
  parseProductPage,
} from "@/features/products/lib/products-search-params";
import { productService } from "@/features/products/services/product-service";
import type { ProductsResponse } from "@/features/products/types/product";
import { prefetchQuery } from "@/lib/react-query/prefetch-query";

const DEFAULT_ITEMS_PER_PAGE = 12;

type ProductsPageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const filters = parseProductFilters(searchParams);
  const currentPage = parseProductPage(searchParams);

  const pagination = {
    page: currentPage,
    limit: DEFAULT_ITEMS_PER_PAGE,
  };

  const { queryClient, dehydratedState } = await prefetchQuery((qc) =>
    qc.prefetchQuery({
      queryKey: productKeys.list(filters, pagination),
      queryFn: () => productService.getProducts(filters, pagination),
    }),
  );

  const data = queryClient.getQueryData<ProductsResponse>(
    productKeys.list(filters, pagination),
  );

  const totalPages =
    data && data.total > 0
      ? Math.max(1, Math.ceil(data.total / DEFAULT_ITEMS_PER_PAGE))
      : 1;

  return (
    <HydrationBoundary state={dehydratedState}>
      <div className="container mx-auto px-4 py-8">
        <PageHeader />
        <ProductsPageClient
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={DEFAULT_ITEMS_PER_PAGE}
          initialFilters={filters}
        />
      </div>
    </HydrationBoundary>
  );
}
