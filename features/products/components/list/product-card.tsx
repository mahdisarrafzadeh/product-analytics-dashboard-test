"use client";

import Image from "next/image";
import Link from "next/link";

import { Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { productService } from "@/features/products/services/product-service";
import { Product } from "@/features/products/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const discountedPrice = productService.calculateDiscountedPrice(product);

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="group h-full overflow-hidden p-0 transition-all hover:scale-[1.02] hover:shadow-lg">
        <CardHeader className="p-0">
          <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover transition-transform group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {product.discountPercentage > 0 && (
              <Badge className="absolute top-2 right-2 bg-red-500 text-white">
                -{product.discountPercentage.toFixed(0)}%
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="mb-2">
            <h3 className="group-hover:text-primary line-clamp-1 text-lg font-semibold transition-colors">
              {product.title}
            </h3>
            <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">
              {product.description}
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <Badge variant="secondary">{product.category}</Badge>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">
                {product.rating.toFixed(1)}
              </span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="flex w-full items-center justify-between">
            <div>
              <p className="text-primary text-2xl font-bold">
                ${discountedPrice.toFixed(2)}
              </p>
              {product.discountPercentage > 0 && (
                <p className="text-muted-foreground text-sm line-through">
                  ${product.price.toFixed(2)}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={product.stock > 0 ? "default" : "destructive"}>
                {product.stock > 0
                  ? `${product.stock} in stock`
                  : "Out of stock"}
              </Badge>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
