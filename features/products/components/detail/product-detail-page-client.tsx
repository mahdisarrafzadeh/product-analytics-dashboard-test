"use client";

import {
  ProductError,
  ProductLoadingSkeleton,
} from "@/features/products/components/detail";
import { ProductDetailContent } from "@/features/products/components/detail";
import { useProduct } from "@/features/products/hooks";
import { productService } from "@/features/products/services/product-service";

type ProductDetailPageClientProps = {
  productId: number;
};

export function ProductDetailPageClient({
  productId,
}: ProductDetailPageClientProps) {
  const { data: product, isLoading, error } = useProduct(productId);

  if (isLoading) {
    return <ProductLoadingSkeleton />;
  }

  if (error || !product) {
    return <ProductError error={error} />;
  }

  const discountedPrice = productService.calculateDiscountedPrice(product);

  return (
    <ProductDetailContent product={product} discountedPrice={discountedPrice} />
  );
}
