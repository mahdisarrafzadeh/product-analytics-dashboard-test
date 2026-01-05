import { Package } from "lucide-react";

export function PageHeader() {
  return (
    <div className="mb-8">
      <h1 className="mb-2 flex items-center gap-3 text-4xl font-bold">
        <Package className="h-10 w-10" />
        Product Analytics Dashboard
      </h1>
      <p className="text-muted-foreground">
        Browse and analyze our complete product catalog with advanced filtering
        and visualization
      </p>
    </div>
  );
}
