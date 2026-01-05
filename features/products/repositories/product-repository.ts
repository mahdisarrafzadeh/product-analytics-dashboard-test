import {
  Category,
  PaginationParams,
  Product,
  ProductFilters,
  ProductSales,
  ProductsResponse,
  ProductWithSales,
} from "@/features/products/types/product";
import { createBaseRepository } from "@/lib/api/base-repository";
import { API_ENDPOINTS } from "@/lib/api/endpoints";

export type ProductRepository = {
  findAll: (params?: {
    filters?: ProductFilters;
    pagination?: PaginationParams;
    select?: string[];
  }) => Promise<ProductsResponse>;
  findById: (id: number) => Promise<ProductWithSales>;
  getCategories: () => Promise<Category[]>;
  getCategoryList: () => Promise<string[]>;
};

function generateMockSalesData(): ProductSales[] {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return months.map((month) => ({
    month,
    sales: Math.floor(Math.random() * 500) + 100,
    revenue: Math.floor(Math.random() * 10000) + 2000,
  }));
}

export function createProductRepository(): ProductRepository {
  const { client } = createBaseRepository();

  async function findAll(params?: {
    filters?: ProductFilters;
    pagination?: PaginationParams;
    select?: string[];
  }): Promise<ProductsResponse> {
    const { filters, pagination, select } = params || {};
    const skip = pagination ? (pagination.page - 1) * pagination.limit : 0;
    const limit = pagination?.limit || 30;

    const queryParams = new URLSearchParams();
    queryParams.append("limit", limit.toString());
    queryParams.append("skip", skip.toString());

    if (select && select.length > 0) {
      queryParams.append("select", select.join(","));
    }

    if (filters?.sortBy) {
      queryParams.append("sortBy", filters.sortBy);
      queryParams.append("order", filters.sortOrder || "asc");
    }

    let endpoint: string;

    if (filters?.search) {
      queryParams.append("q", filters.search);
      endpoint = `${API_ENDPOINTS.PRODUCTS.SEARCH}?${queryParams.toString()}`;
    } else if (filters?.category) {
      endpoint = `${API_ENDPOINTS.PRODUCTS.CATEGORY(
        filters.category,
      )}?${queryParams.toString()}`;
    } else {
      endpoint = `${API_ENDPOINTS.PRODUCTS.LIST}?${queryParams.toString()}`;
    }

    const response = await client.get<ProductsResponse>(endpoint);

    let products: Product[] = response.products;

    if (filters?.minPrice !== undefined || filters?.maxPrice !== undefined) {
      products = products.filter((product: Product) => {
        if (
          filters.minPrice !== undefined &&
          product.price < filters.minPrice
        ) {
          return false;
        }
        if (
          filters.maxPrice !== undefined &&
          product.price > filters.maxPrice
        ) {
          return false;
        }
        return true;
      });
    }

    return {
      ...response,
      products,
      total: response.total,
      skip,
      limit,
    };
  }

  async function findById(id: number): Promise<ProductWithSales> {
    const product = await client.get<Product>(
      API_ENDPOINTS.PRODUCTS.DETAIL(id.toString()),
    );
    const salesData = generateMockSalesData();

    return {
      ...product,
      salesData,
    };
  }

  async function getCategories(): Promise<Category[]> {
    return client.get<Category[]>(API_ENDPOINTS.PRODUCTS.CATEGORIES);
  }

  async function getCategoryList(): Promise<string[]> {
    return client.get<string[]>(API_ENDPOINTS.PRODUCTS.CATEGORY_LIST);
  }

  return { findAll, findById, getCategories, getCategoryList };
}
