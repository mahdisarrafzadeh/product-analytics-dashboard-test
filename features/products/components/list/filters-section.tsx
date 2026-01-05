"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { ProductFilters } from "./product-filters";

export function FiltersSection() {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Filters & Search</CardTitle>
      </CardHeader>
      <CardContent>
        <ProductFilters />
      </CardContent>
    </Card>
  );
}
