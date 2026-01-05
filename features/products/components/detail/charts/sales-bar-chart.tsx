"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  BAR_RADIUS,
  CHART_COLORS,
  CHART_DIMENSIONS,
  commonAxisProps,
  commonCartesianGridProps,
  commonTooltipStyle,
} from "./chart-config";
import type { ChartProps } from "./types";

export function SalesBarChart({ data }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height={CHART_DIMENSIONS.height}>
      <BarChart data={data}>
        <CartesianGrid {...commonCartesianGridProps} />
        <XAxis dataKey="month" {...commonAxisProps} />
        <YAxis {...commonAxisProps} />
        <Tooltip contentStyle={commonTooltipStyle} />
        <Legend />
        <Bar
          dataKey="sales"
          fill={CHART_COLORS.primary}
          name="Sales (Units)"
          radius={BAR_RADIUS}
        />
        <Bar
          dataKey="revenue"
          fill={CHART_COLORS.destructive}
          name="Revenue ($)"
          radius={BAR_RADIUS}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
