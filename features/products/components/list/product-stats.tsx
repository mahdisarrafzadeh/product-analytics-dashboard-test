interface ProductStatsProps {
  currentPage: number;
  itemsPerPage: number;
  total: number;
}

export function ProductStats({
  currentPage,
  itemsPerPage,
  total,
}: ProductStatsProps) {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, total);

  return (
    <div className="mb-6 flex items-center justify-between">
      <p className="text-muted-foreground text-sm">
        Showing {startItem}-{endItem} of {total} products
      </p>
    </div>
  );
}
