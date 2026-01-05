export const CHART_COLORS = {
  primary: "hsl(var(--primary))",
  destructive: "hsl(var(--destructive))",
  muted: "hsl(var(--muted))",
  background: "hsl(var(--background))",
  border: "hsl(var(--border))",
} as const;

export const CHART_DIMENSIONS = {
  height: 350,
  tickFontSize: 12,
  lineDotRadius: 4,
  lineDotActiveRadius: 6,
  lineStrokeWidth: 2,
} as const;

export const BAR_RADIUS: [number, number, number, number] = [4, 4, 0, 0];

export const commonAxisProps = {
  tick: { fontSize: CHART_DIMENSIONS.tickFontSize },
  className: "text-muted-foreground",
} as const;

export const commonTooltipStyle = {
  backgroundColor: CHART_COLORS.background,
  border: `1px solid ${CHART_COLORS.border}`,
  borderRadius: "6px",
} as const;

export const commonCartesianGridProps = {
  strokeDasharray: "3 3",
  className: "stroke-muted",
} as const;
