"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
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

export function SalesLineChart({ data }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height={CHART_DIMENSIONS.height}>
      <LineChart data={data}>
        <CartesianGrid {...commonCartesianGridProps} />
        <XAxis dataKey="month" {...commonAxisProps} />
        <YAxis yAxisId="left" {...commonAxisProps} />
        <YAxis yAxisId="right" orientation="right" {...commonAxisProps} />
        <Tooltip contentStyle={commonTooltipStyle} />
        <Legend />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="sales"
          stroke={CHART_COLORS.primary}
          strokeWidth={CHART_DIMENSIONS.lineStrokeWidth}
          dot={{ r: CHART_DIMENSIONS.lineDotRadius }}
          activeDot={{ r: CHART_DIMENSIONS.lineDotActiveRadius }}
          name="Sales (Units)"
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="revenue"
          stroke={CHART_COLORS.destructive}
          strokeWidth={CHART_DIMENSIONS.lineStrokeWidth}
          dot={{ r: CHART_DIMENSIONS.lineDotRadius }}
          activeDot={{ r: CHART_DIMENSIONS.lineDotActiveRadius }}
          name="Revenue ($)"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
