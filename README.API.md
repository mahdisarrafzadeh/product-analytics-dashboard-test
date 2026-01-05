# API Architecture

## Structure

```
lib/api/
├── client.ts          # Axios instance wrapper (typed) + default singleton
├── base-repository.ts # Base repository factory (injectable baseURL)
├── endpoints.ts       # API endpoint constants
├── error-handler.ts   # Centralized error handling (ApiException)
└── types.ts           # API error/request types
```

## Features

### ✅ Axios Integration

- **Timeout handling**: 30s default
- **Request/Response interceptors**: Hook points for auth tokens, logging
- **Proper error handling**: Typed `ApiException` with status codes
- **AbortController support**: Request cancellation via `signal`

### ✅ Type Safety

- Strict typing for all API responses
- Custom `ApiException` with `ApiErrorCode`
- No `any` types - using generics throughout

### ✅ Error Handling

```typescript
try {
  const data = await apiClient.get<Product>("/products/1");
} catch (error) {
  if (error instanceof ApiException) {
    console.log(error.status); // 404
    console.log(error.code); // ApiErrorCode.NOT_FOUND
    console.log(error.message); // "Product not found"
  }
}
```

### ✅ Centralized Configuration

- Environment-based base URL via `NEXT_PUBLIC_API_URL`
- Global headers and timeout configuration
- Single source of truth for API endpoints

## Usage

### Basic GET Request (Repository Pattern)

```typescript
import { createBaseRepository } from "@/lib/api/base-repository";
import { API_ENDPOINTS } from "@/lib/api/endpoints";

const { client } = createBaseRepository();
const products = await client.get<ProductsResponse>(
  API_ENDPOINTS.PRODUCTS.LIST,
);
```

### Using the Default Singleton Client

```typescript
import { apiClient } from "@/lib/api/client";

const products = await apiClient.get<ProductsResponse>("/products");
```

### POST with Data

```typescript
const newProduct = await client.post<Product, CreateProductDto>(
  API_ENDPOINTS.PRODUCTS.LIST,
  { title: "New Product", price: 100 },
);
```

### Request Cancellation

```typescript
const controller = new AbortController();
const products = await client.get<Product[]>(API_ENDPOINTS.PRODUCTS.LIST, {
  signal: controller.signal,
});

// Cancel request
controller.abort();
```

### Custom Timeout

```typescript
const product = await client.get<Product>(API_ENDPOINTS.PRODUCTS.DETAIL("1"), {
  timeout: 5000,
});
```

## Where This Is Used

- **Feature repositories** (e.g. `features/products/repositories/product-repository.ts`) should consume `createBaseRepository()` + `API_ENDPOINTS`.
- **Feature services** (e.g. `features/products/services/product-service.ts`) should depend on repository contracts and expose app-friendly methods.

## Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://api.yourapp.com
```

## Adding New Endpoints

1. **Add to `endpoints.ts`**:

```typescript
export const API_ENDPOINTS = {
  PRODUCTS: { ... },
  USERS: {
    LIST: "/users",
    DETAIL: (id: string) => `/users/${id}`,
  },
} as const;
```

2. **Create repository**:

```typescript
export function createUserRepository(): UserRepository {
  const { client } = createBaseRepository();

  async function findAll(): Promise<User[]> {
    return client.get<User[]>(API_ENDPOINTS.USERS.LIST);
  }

  return { findAll };
}
```

## Interceptor Examples

### Add Auth Token

```typescript
// In client.ts
instance.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Refresh Token on 401

```typescript
// In client.ts
instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await refreshToken();
      return instance.request(error.config);
    }
    return Promise.reject(error);
  },
);
```

## Migration from Fetch

**Before:**

```typescript
const response = await fetch(`${baseUrl}/products`);
const data = await response.json();
```

**After:**

```typescript
const data = await client.get<ProductsResponse>(API_ENDPOINTS.PRODUCTS.LIST);
```
