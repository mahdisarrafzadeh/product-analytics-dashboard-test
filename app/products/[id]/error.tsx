"use client";

import { useEffect } from "react";

import { ProductError } from "@/features/products/components/detail";

type ProductDetailErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ProductDetailError({
  error,
  reset,
}: ProductDetailErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ProductError error={error} retry={reset} />;
}
