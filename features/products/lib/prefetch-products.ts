import { productService } from "@/features/products/services/product-service";
import type {
  PaginationParams,
  ProductFilters,
} from "@/features/products/types/product";
import { prefetchQuery } from "@/lib/react-query/prefetch-query";

import { productKeys } from "./query-keys";

export async function prefetchProducts(
  filters?: ProductFilters,
  pagination?: PaginationParams,
) {
  const { dehydratedState } = await prefetchQuery((queryClient) =>
    queryClient.prefetchQuery({
      queryKey: productKeys.list(filters, pagination),
      queryFn: () => productService.getProducts(filters, pagination),
    }),
  );

  return dehydratedState;
}
