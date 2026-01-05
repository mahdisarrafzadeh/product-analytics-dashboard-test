import Image from "next/image";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  if (!images || images.length <= 1) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Gallery</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-2">
          {images.slice(0, 4).map((image, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-lg"
            >
              <Image
                src={image}
                alt={`${title} image ${index + 1}`}
                fill
                className="cursor-pointer object-cover transition-transform hover:scale-110"
                sizes="(max-width: 1024px) 25vw, 12.5vw"
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
