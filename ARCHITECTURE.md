# Architecture Documentation

## Overview

This document describes the technical architecture and design decisions of the Product Analytics Dashboard application.

## Core Principles

### SOLID Principles

- **Single Responsibility**: Each component/service has one clear purpose
- **Open/Closed**: System is extensible without modifying existing code
- **Liskov Substitution**: Repository pattern allows swapping data sources
- **Interface Segregation**: Components receive only required props
- **Dependency Inversion**: Services depend on abstractions (repositories)

### Clean Architecture Layers

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│   (Components, Pages, UI Elements)      │
├─────────────────────────────────────────┤
│         Application Layer               │
│   (Hooks, State Management, Routes)     │
├─────────────────────────────────────────┤
│         Domain Layer                    │
│   (Types, Models, Business Logic)       │
├─────────────────────────────────────────┤
│         Infrastructure Layer            │
│   (Repositories, API, External Services)│
└─────────────────────────────────────────┘
```

## Directory Structure

### `/app` - Next.js App Router

- **Purpose**: Define routes and pages
- **Pattern**: File-based routing with layouts
- **Server Components**: Default for better performance
- **Client Components**: Used when interactivity required

### `/features` - Feature Modules (Source of Truth)

- **Purpose**: Feature-based modules that encapsulate UI, hooks, state, services, repositories, and types
- **Pattern**: Colocate everything related to a feature (e.g., `features/products/*`)
- **Imports**: Prefer consuming features via `@/features/<feature>` and feature subpaths

### `/components` - UI Components

- **Shared UI**: Design system components (e.g., `components/ui`)
- **Shared layout**: Common layout primitives (e.g. header)

### `/lib` - Shared Infrastructure

- **`lib/api`**: Typed Axios client, endpoint constants, error handling (`ApiException`)
- **`lib/react-query`**: Query client factory + server-side prefetch utilities
- **`lib/providers`**: App-wide providers (Theme + React Query)

## Data Flow

```
User Interaction
       ↓
Client Component (UI Layer)
       ↓
Custom Hook (useProductsPage / useProducts)
       ↓
Service Layer (ProductService)
       ↓
Repository Layer (ProductRepository)
       ↓
External API (DummyJSON via lib/api ApiClient)
       ↓
Response Transformation
       ↓
State Update (React Query Cache)
       ↓
UI Re-render
```

### Server-Side Prefetch (App Router)

Some routes prefetch data on the server and hydrate it on the client:

```
/app/products/page.tsx (Server Component)
  ↓ prefetchQuery + dehydrate
HydrationBoundary
  ↓
ProductsPageClient (Client Component)
  ↓
useProductsPage → useProducts → React Query
```

## Key Design Patterns

### 1. Repository Pattern

```typescript
type BaseRepository = {
  client: ApiClient;
};

function createBaseRepository(baseURL?: string): BaseRepository;

type ProductRepository = {
  findAll: (params?: {
    filters?: ProductFilters;
    pagination?: PaginationParams;
    select?: string[];
  }) => Promise<ProductsResponse>;
  findById: (id: number) => Promise<ProductWithSales>;
};
```

### 2. Service Layer Pattern

```typescript
class ProductService {
  constructor(private repository: ProductRepository) {}

  async getProducts(filters?: ProductFilters): Promise<ProductsResponse> {
    // Business logic here
    return this.repository.findAll(filters);
  }
}
```

### 3. Custom Hook Pattern

```typescript
function useProducts(filters?: ProductFilters) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () => productService.getProducts(filters),
  });
}
```

### 4. Provider Pattern

```typescript
<QueryProvider>
  <ThemeProvider>
    <App />
  </ThemeProvider>
</QueryProvider>
```

## State Management Strategy

### Server State (React Query)

- **Products data**: Cached and synced with server
- **Categories**: Cached with longer stale time
- **Product details**: Individual cache entries
- **Background refetching**: Keep data fresh

### Client State (Zustand)

- **Filter settings**: Search, sort, category
- **Pagination**: Current page, items per page
- **UI preferences**: Theme, layout options
- **Temporary state**: Form inputs, modals

Client state is scoped to the feature module (e.g. `features/products/store/use-product-store.ts`) and is consumed by feature hooks such as `useProductsPage`.

### Component State (useState)

- **Form inputs**: Controlled components
- **UI toggles**: Dropdowns, modals
- **Temporary values**: Non-persisted data

## Performance Optimizations

### 1. Server-Side Rendering

- Initial page load with data
- Better SEO and performance scores
- Reduced time to first byte

### 2. Code Splitting

- Route-based splitting with Next.js
- Dynamic imports for heavy components
- Lazy loading for charts

### 3. Image Optimization

- Next.js Image component
- Automatic format selection (WebP)
- Lazy loading with blur placeholders
- Responsive sizing

### 4. Data Caching

- React Query cache management
- Stale-while-revalidate strategy
- Optimistic updates for mutations
- Background refetching

### 5. Bundle Optimization

- Tree shaking with ES modules
- Minification in production
- Compression with gzip/brotli
- CSS purging with Tailwind

## Security Considerations

### 1. Input Validation

- Client-side validation for UX
- Server-side validation (when applicable)
- Sanitization of user inputs
- Type checking with TypeScript

### 2. API Security

- HTTPS for all requests
- Rate limiting considerations
- Error message sanitization
- CORS configuration

### 3. Dependency Security

- Regular dependency updates
- Security audit with npm audit
- Minimal dependency footprint
- Lock file for versions

## Scalability Considerations

### 1. Component Architecture

- Modular, reusable components
- Clear separation of concerns
- Easy to add new features
- Minimal coupling

### 2. Data Architecture

- Repository pattern for data source flexibility
- Service layer for business logic isolation
- Caching strategy for performance
- Pagination for large datasets

### 3. State Architecture

- Separation of server/client state
- Normalized data structures
- Efficient update patterns
- Minimal re-renders

## Testing Strategy

### Unit Tests

- Services: Business logic validation
- Utilities: Helper function testing
- Components: Isolated component testing
- Hooks: Custom hook logic

### Integration Tests

- API integration: Repository layer
- Component integration: User flows
- State management: Store updates

### E2E Tests

- Critical user journeys
- Cross-browser compatibility
- Performance benchmarks
- Accessibility compliance

## Deployment Architecture

### Build Process

1. TypeScript compilation
2. Next.js optimization
3. Asset optimization
4. Static generation where possible

### Hosting Options

- **Vercel**: Optimal for Next.js
- **Netlify**: Alternative with good DX
- **AWS**: For enterprise requirements
- **Docker**: Container-based deployment

### CI/CD Pipeline

1. Code push to repository
2. Automated tests run
3. Build verification
4. Deployment to staging
5. Production deployment

## Monitoring & Analytics

### Performance Monitoring

- Core Web Vitals tracking
- Error boundary implementation
- Performance budgets
- Real user monitoring (RUM)

### Error Tracking

- Client-side error boundaries
- API error logging
- Structured logging format
- Alert configuration

## Future Enhancements

### Technical Debt

- Add comprehensive test coverage
- Implement error boundaries
- Add performance monitoring
- Improve accessibility

### Feature Additions

- User authentication
- Real-time updates
- Export functionality
- Advanced analytics

### Infrastructure

- CDN implementation
- Database integration
- Microservices architecture
- GraphQL API layer

## Conclusion

This architecture provides a solid foundation for a scalable, maintainable product analytics dashboard. The separation of concerns, use of modern patterns, and focus on performance ensure the application can grow with requirements while maintaining code quality.
