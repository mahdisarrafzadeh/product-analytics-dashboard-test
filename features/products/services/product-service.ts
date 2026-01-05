import {
  createProductRepository,
  ProductRepository,
} from "@/features/products/repositories/product-repository";
import {
  PaginationParams,
  Product,
  ProductFilters,
  ProductsResponse,
  ProductWithSales,
} from "@/features/products/types/product";

export type ProductService = {
  getProducts: (
    filters?: ProductFilters,
    pagination?: PaginationParams,
  ) => Promise<ProductsResponse>;
  getProductById: (id: number) => Promise<ProductWithSales>;
  getCategoryList: () => Promise<string[]>;
  calculateDiscountedPrice: (product: Product) => number;
  filterProductsByPriceRange: (
    products: Product[],
    minPrice?: number,
    maxPrice?: number,
  ) => Product[];
};

export function createProductService(
  repository: ProductRepository = createProductRepository(),
): ProductService {
  async function getProducts(
    filters?: ProductFilters,
    pagination?: PaginationParams,
  ): Promise<ProductsResponse> {
    return repository.findAll({ filters, pagination });
  }

  async function getProductById(id: number): Promise<ProductWithSales> {
    return repository.findById(id);
  }

  async function getCategoryList(): Promise<string[]> {
    return repository.getCategoryList();
  }

  function calculateDiscountedPrice(product: Product): number {
    return product.price * (1 - product.discountPercentage / 100);
  }

  function filterProductsByPriceRange(
    products: Product[],
    minPrice?: number,
    maxPrice?: number,
  ): Product[] {
    return products.filter((product) => {
      const price = calculateDiscountedPrice(product);
      if (minPrice !== undefined && price < minPrice) return false;
      if (maxPrice !== undefined && price > maxPrice) return false;
      return true;
    });
  }

  return {
    getProducts,
    getProductById,
    getCategoryList,
    calculateDiscountedPrice,
    filterProductsByPriceRange,
  };
}

export const productService = createProductService();
