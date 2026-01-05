import { Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";

interface ProductInfoProps {
  title: string;
  category: string;
  brand: string;
  rating: number;
  description: string;
}

export function ProductInfo({
  title,
  category,
  brand,
  rating,
  description,
}: ProductInfoProps) {
  return (
    <div>
      <h1 className="mb-2 text-4xl font-bold">{title}</h1>
      <div className="mb-4 flex items-center gap-4">
        <Badge variant="secondary" className="text-sm">
          {category}
        </Badge>
        <Badge variant="outline" className="text-sm">
          {brand}
        </Badge>
        <div className="flex items-center gap-1">
          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold">{rating.toFixed(1)}</span>
        </div>
      </div>
      <p className="text-muted-foreground text-lg">{description}</p>
    </div>
  );
}
