import { Package, Shield, Truck } from "lucide-react";

export function ProductFeatures() {
  return (
    <div className="space-y-3 border-t pt-4">
      <div className="flex items-center gap-2 text-sm">
        <Truck className="text-muted-foreground h-4 w-4" />
        <span>Free shipping on orders over $50</span>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <Shield className="text-muted-foreground h-4 w-4" />
        <span>2 Year warranty included</span>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <Package className="text-muted-foreground h-4 w-4" />
        <span>Easy returns within 30 days</span>
      </div>
    </div>
  );
}
