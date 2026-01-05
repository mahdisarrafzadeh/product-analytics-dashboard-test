"use client";

import { lazy, Suspense } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SalesStatsCards } from "@/features/products/components/detail/stats/sales-stats-cards";
import { ProductSales } from "@/features/products/types/product";

const SalesLineChart = lazy(() =>
  import("@/features/products/components/detail/charts").then((mod) => ({
    default: mod.SalesLineChart,
  })),
);
const SalesBarChart = lazy(() =>
  import("@/features/products/components/detail/charts").then((mod) => ({
    default: mod.SalesBarChart,
  })),
);
const SalesAreaChart = lazy(() =>
  import("@/features/products/components/detail/charts").then((mod) => ({
    default: mod.SalesAreaChart,
  })),
);

interface SalesChartProps {
  salesData: ProductSales[];
  productTitle: string;
}

function ChartFallback() {
  return (
    <div className="flex h-[350px] items-center justify-center">
      <div className="text-muted-foreground text-sm">Loading chart...</div>
    </div>
  );
}

export function SalesChart({ salesData, productTitle }: SalesChartProps) {
  return (
    <div className="space-y-6">
      <SalesStatsCards salesData={salesData} />

      <Card>
        <CardHeader>
          <CardTitle>Sales Analytics</CardTitle>
          <CardDescription>
            Monthly sales performance for {productTitle}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="line" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="line">Line Chart</TabsTrigger>
              <TabsTrigger value="bar">Bar Chart</TabsTrigger>
              <TabsTrigger value="area">Area Chart</TabsTrigger>
            </TabsList>

            <TabsContent value="line" className="mt-6">
              <Suspense fallback={<ChartFallback />}>
                <SalesLineChart data={salesData} />
              </Suspense>
            </TabsContent>

            <TabsContent value="bar" className="mt-6">
              <Suspense fallback={<ChartFallback />}>
                <SalesBarChart data={salesData} />
              </Suspense>
            </TabsContent>

            <TabsContent value="area" className="mt-6">
              <Suspense fallback={<ChartFallback />}>
                <SalesAreaChart data={salesData} />
              </Suspense>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
