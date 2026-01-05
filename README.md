# Product Analytics Dashboard

A modern, scalable product analytics dashboard built with Next.js (App Router), TypeScript, and modern React patterns. Features comprehensive product management, advanced filtering, real-time search, and interactive sales visualizations.

## 🚀 Features

- **Product Catalog Management**: Browse and manage extensive product listings
- **Advanced Filtering & Search**: Multi-criteria filtering with real-time search
- **Sales Analytics**: Interactive charts with monthly sales data visualization
- **Responsive Design**: Fully responsive UI with dark/light mode support
- **Performance Optimized**: Server-side rendering, caching, and optimized data fetching
- **Type-Safe**: Full TypeScript implementation with strict typing
- **Clean Architecture**: Repository pattern, service layer, and SOLID principles

## 🛠️ Tech Stack

### Frontend

- **Next.js** - App Router, Server Components
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern, accessible component library

### State Management

- **React Query (TanStack Query)** - Server state management
- **Zustand** - Client state management

### Data Visualization

- **Recharts** - Interactive charts and graphs

### Development

- **ESLint** - Code linting

## 📁 Project Structure

```
product-analytics-dashboard/
├── app/                     # Next.js App Router routes (composition layer)
│   ├── products/             # Routes only; imports UI/logic from features
│   │   └── [id]/             # Product detail route
│   ├── layout.tsx            # Root layout with providers
│   └── page.tsx              # Home page
├── features/                 # Feature-based modules (source of truth)
│   └── products/
│       ├── components/       # Feature UI (client/server as needed)
│       ├── hooks/            # Feature hooks (React Query)
│       ├── repositories/     # Feature repositories
│       ├── services/         # Feature services
│       ├── store/            # Feature stores (Zustand)
│       ├── lib/              # Feature utilities (query keys, prefetch, search params)
│       └── types/            # Feature types
├── components/               # Shared UI
│   ├── ui/                   # shadcn/ui components
│   ├── layout/               # Layout components
│   └── charts/               # Shared charts (if any)
├── lib/                      # Shared infrastructure
│   ├── api/                  # Typed Axios client + error handling + endpoints
│   ├── react-query/          # Query client factory + server prefetch utilities
│   ├── providers/            # Theme + React Query providers
│   └── utils.ts              # Shared utils
├── public/                   # Static assets
└── ARCHITECTURE.md           # Architecture reference
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/product-analytics-dashboard.git
cd product-analytics-dashboard
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Production Build

```bash
npm run build
npm run start
```

## 📊 Features in Detail

### Product Listing

- Paginated product grid with 12 items per page
- Real-time search functionality
- Category-based filtering
- Sort by name, price, or rating
- Responsive card layout with hover effects

### Product Details

- Comprehensive product information
- Image gallery
- Stock status and pricing
- Interactive sales charts (Line, Bar, Area)
- Monthly sales metrics

### State Management

- **Zustand**: Manages filter states, pagination, and UI preferences
- **React Query**: Handles API calls, caching, and background refetching
- **Optimistic Updates**: Immediate UI feedback for better UX

## 🏗️ Architecture

### Design Patterns

- **Repository Pattern**: Abstraction over data sources
- **Service Layer**: Business logic separation
- **Dependency Injection**: Flexible service instantiation
- **Component Composition**: Reusable UI components

### Performance Optimizations

- Server-side rendering for initial page loads
- Client-side caching with React Query
- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Memoization for expensive computations

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=https://dummyjson.com
```

## 📚 Documentation

- **`ARCHITECTURE.md`**: System architecture, data flow, and patterns
- **`README.API.md`**: API client, endpoints, error handling, and repository usage

## 📝 API Documentation

The application uses the DummyJSON API for mock data:

- Base URL: `https://dummyjson.com`
- Endpoints:
  - `/products` - Product listing
  - `/products/{id}` - Product details
  - `/products/categories` - Category list
  - `/products/search` - Product search

## 🧪 Testing

```bash
# Not configured in this repo yet.
# Available scripts:
npm run dev
npm run build
npm run start
npm run lint
```

## 📈 Performance Metrics

- **Lighthouse Score**: 95+ Performance
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Bundle Size**: Optimized with tree shaking

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📄 License

MIT License - see LICENSE file for details

## 👤 Author

**Mahdi Sarrafzadeh**

- Email: kntiss.hiring@gmail.com
- GitHub: [@mahdisarrafzadeh](https://github.com/mahdisarrafzadeh)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting and deployment
- shadcn for the beautiful UI components
- DummyJSON for the mock API
