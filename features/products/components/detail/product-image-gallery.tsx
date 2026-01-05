import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface ProductImageGalleryProps {
  thumbnail: string;
  title: string;
  discountPercentage: number;
}

export function ProductImageGallery({
  thumbnail,
  title,
  discountPercentage,
}: ProductImageGalleryProps) {
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-square">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
        {discountPercentage > 0 && (
          <Badge className="absolute top-4 right-4 bg-red-500 px-3 py-1 text-lg text-white">
            -{discountPercentage.toFixed(0)}%
          </Badge>
        )}
      </div>
    </Card>
  );
}
