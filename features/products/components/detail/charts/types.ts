import type { ProductSales } from "@/features/products/types/product";

export type ChartData = ProductSales[];

export type ChartProps = {
  data: ChartData;
};
