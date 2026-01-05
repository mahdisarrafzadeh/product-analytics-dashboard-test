export const API_ENDPOINTS = {
  PRODUCTS: {
    LIST: "/products",
    DETAIL: (id: string) => `/products/${id}`,
    SEARCH: "/products/search",
    CATEGORY: (category: string) => `/products/category/${category}`,
    CATEGORIES: "/products/categories",
    CATEGORY_LIST: "/products/category-list",
  },
} as const;
