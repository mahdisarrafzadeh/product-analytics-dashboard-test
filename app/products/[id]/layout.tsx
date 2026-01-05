import { Metadata } from "next";

import { productService } from "@/features/products/services/product-service";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const productId = Number.parseInt(id, 10);

  if (!Number.isFinite(productId) || productId < 1) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  try {
    const product = await productService.getProductById(productId);

    return {
      title: product.title,
      description: product.description,
      openGraph: {
        title: product.title,
        description: product.description,
        images: [product.thumbnail],
      },
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }
}

export default async function ProductDetailLayout({ children }: LayoutProps) {
  return <>{children}</>;
}
