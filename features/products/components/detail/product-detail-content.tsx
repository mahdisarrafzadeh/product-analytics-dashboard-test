import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ProductWithSales } from "@/features/products/types/product";

import { ProductFeatures } from "./product-features";
import { ProductGallery } from "./product-gallery";
import { ProductImageGallery } from "./product-image-gallery";
import { ProductInfo } from "./product-info";
import { ProductPricing } from "./product-pricing";
import { SalesChart } from "./sales-chart";

type ProductDetailContentProps = {
  product: ProductWithSales;
  discountedPrice: number;
};

export function ProductDetailContent({
  product,
  discountedPrice,
}: ProductDetailContentProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/products">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Link>
      </Button>

      <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <ProductImageGallery
          thumbnail={product.thumbnail}
          title={product.title}
          discountPercentage={product.discountPercentage}
        />

        <div className="space-y-6">
          <ProductInfo
            title={product.title}
            category={product.category}
            brand={product.brand}
            rating={product.rating}
            description={product.description}
          />

          <Card>
            <CardContent className="p-6">
              <ProductPricing
                discountedPrice={discountedPrice}
                originalPrice={product.price}
                discountPercentage={product.discountPercentage}
                stock={product.stock}
              />
              <ProductFeatures />
            </CardContent>
          </Card>

          <ProductGallery images={product.images} title={product.title} />
        </div>
      </div>

      <SalesChart salesData={product.salesData} productTitle={product.title} />
    </div>
  );
}
