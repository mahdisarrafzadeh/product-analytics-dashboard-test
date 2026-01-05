import { productKeys } from "@/features/products/lib/query-keys";
import { productService } from "@/features/products/services/product-service";
import { prefetchQuery } from "@/lib/react-query/prefetch-query";

export async function prefetchProduct(id: number) {
  return prefetchQuery((queryClient) =>
    queryClient.prefetchQuery({
      queryKey: productKeys.detail(id),
      queryFn: () => productService.getProductById(id),
    }),
  );
}
