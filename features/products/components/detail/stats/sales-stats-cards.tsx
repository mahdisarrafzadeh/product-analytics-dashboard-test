import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProductSales } from "@/features/products/types/product";

type SalesStatsCardsProps = {
  salesData: ProductSales[];
};

type StatCardProps = {
  title: string;
  value: string;
  description: string;
};

function StatCard({ title, value, description }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-muted-foreground text-sm font-medium">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-muted-foreground mt-1 text-xs">{description}</p>
      </CardContent>
    </Card>
  );
}

export function SalesStatsCards({ salesData }: SalesStatsCardsProps) {
  const totalSales = salesData.reduce((sum, item) => sum + item.sales, 0);
  const totalRevenue = salesData.reduce((sum, item) => sum + item.revenue, 0);
  const avgSalesPerMonth = Math.round(totalSales / salesData.length);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <StatCard
        title="Total Sales"
        value={totalSales.toLocaleString()}
        description="Units sold this year"
      />
      <StatCard
        title="Total Revenue"
        value={`$${totalRevenue.toLocaleString()}`}
        description="Revenue generated"
      />
      <StatCard
        title="Avg Sales/Month"
        value={avgSalesPerMonth.toLocaleString()}
        description="Average monthly units"
      />
    </div>
  );
}
