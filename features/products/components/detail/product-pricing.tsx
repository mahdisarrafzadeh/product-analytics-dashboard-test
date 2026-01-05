import { Badge } from "@/components/ui/badge";

interface ProductPricingProps {
  discountedPrice: number;
  originalPrice: number;
  discountPercentage: number;
  stock: number;
}

export function ProductPricing({
  discountedPrice,
  originalPrice,
  discountPercentage,
  stock,
}: ProductPricingProps) {
  return (
    <>
      <div className="mb-4 flex items-baseline gap-3">
        <span className="text-primary text-4xl font-bold">
          ${discountedPrice}
        </span>
        {discountPercentage > 0 && (
          <span className="text-muted-foreground text-xl line-through">
            ${originalPrice}
          </span>
        )}
      </div>

      <Badge variant={stock > 0 ? "default" : "destructive"} className="mb-4">
        {stock > 0 ? `${stock} units in stock` : "Out of stock"}
      </Badge>
    </>
  );
}
