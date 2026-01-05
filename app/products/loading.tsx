import { ProductList } from "@/features/products/components/list";

export default function ProductsLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <ProductList products={[]} isLoading />
    </div>
  );
}
