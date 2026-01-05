import Link from "next/link";

import { ArrowRight, BarChart3, Filter, Package, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="mb-16 text-center">
        <h1 className="from-primary to-primary/60 mb-4 bg-gradient-to-r bg-clip-text text-5xl font-bold text-transparent">
          Product Analytics Dashboard
        </h1>
        <p className="text-muted-foreground mx-auto mb-8 max-w-2xl text-xl">
          Advanced analytics and visualization platform for comprehensive
          product insights and data-driven decision making
        </p>
        <div className="flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/products">
              Browse Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="https://github.com">View on GitHub</Link>
          </Button>
        </div>
      </section>

      <section className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <Package className="text-primary mb-2 h-10 w-10" />
            <CardTitle>Product Catalog</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Browse through extensive product listings with detailed
              information and pricing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <BarChart3 className="text-primary mb-2 h-10 w-10" />
            <CardTitle>Sales Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Visualize sales trends with interactive charts and comprehensive
              metrics
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Filter className="text-primary mb-2 h-10 w-10" />
            <CardTitle>Advanced Filtering</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Filter products by category, price range, and custom search
              parameters
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Search className="text-primary mb-2 h-10 w-10" />
            <CardTitle>Smart Search</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Find products instantly with intelligent search and sorting
              capabilities
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="mb-16">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="mb-2 text-3xl">
              Technical Architecture
            </CardTitle>
            <CardDescription className="text-lg">
              Built with modern technologies and best practices
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h3 className="mb-3 text-lg font-semibold">Frontend Stack</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="bg-primary h-2 w-2 rounded-full" />
                    Next.js 14+ with App Router
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="bg-primary h-2 w-2 rounded-full" />
                    TypeScript for type safety
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="bg-primary h-2 w-2 rounded-full" />
                    Tailwind CSS & shadcn/ui
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="bg-primary h-2 w-2 rounded-full" />
                    Recharts for data visualization
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 text-lg font-semibold">
                  State & Data Management
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="bg-primary h-2 w-2 rounded-full" />
                    React Query for server state
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="bg-primary h-2 w-2 rounded-full" />
                    Zustand for client state
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="bg-primary h-2 w-2 rounded-full" />
                    Repository pattern architecture
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="bg-primary h-2 w-2 rounded-full" />
                    SOLID principles & clean code
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="text-center">
        <h2 className="mb-4 text-3xl font-bold">Ready to Explore?</h2>
        <p className="text-muted-foreground mb-8 text-lg">
          Dive into our comprehensive product analytics platform
        </p>
        <Button asChild size="lg" className="px-8">
          <Link href="/products">
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
