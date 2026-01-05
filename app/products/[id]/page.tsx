import { HydrationBoundary } from "@tanstack/react-query";

import { ProductError } from "@/features/products/components/detail";
import { ProductDetailPageClient } from "@/features/products/components/detail/product-detail-page-client";
import { prefetchProduct } from "@/features/products/lib/prefetch-product";

type ProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const productId = Number.parseInt(id, 10);

  if (!Number.isFinite(productId) || productId < 1) {
    return <ProductError />;
  }

  const { dehydratedState } = await prefetchProduct(productId);

  return (
    <HydrationBoundary state={dehydratedState}>
      <ProductDetailPageClient productId={productId} />
    </HydrationBoundary>
  );
}
