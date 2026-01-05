"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  CHART_COLORS,
  CHART_DIMENSIONS,
  commonAxisProps,
  commonCartesianGridProps,
  commonTooltipStyle,
} from "./chart-config";
import type { ChartProps } from "./types";

export function SalesAreaChart({ data }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height={CHART_DIMENSIONS.height}>
      <AreaChart data={data}>
        <CartesianGrid {...commonCartesianGridProps} />
        <XAxis dataKey="month" {...commonAxisProps} />
        <YAxis {...commonAxisProps} />
        <Tooltip contentStyle={commonTooltipStyle} />
        <Legend />
        <Area
          type="monotone"
          dataKey="sales"
          stackId="1"
          stroke={CHART_COLORS.primary}
          fill={CHART_COLORS.primary}
          fillOpacity={0.6}
          name="Sales (Units)"
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stackId="2"
          stroke={CHART_COLORS.destructive}
          fill={CHART_COLORS.destructive}
          fillOpacity={0.4}
          name="Revenue ($)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
