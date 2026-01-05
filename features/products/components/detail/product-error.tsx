import Link from "next/link";

import { ArrowLeft, RotateCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ProductErrorProps {
  error?: unknown;
  retry?: () => void;
}

export function ProductError({ error, retry }: ProductErrorProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="border-destructive">
        <CardContent className="space-y-4 pt-6">
          <p className="text-destructive">
            {error ? "Error loading product details." : "Product not found."}
          </p>
          <div className="flex flex-wrap gap-3">
            {retry && (
              <Button variant="destructive" onClick={retry}>
                <RotateCw className="mr-2 h-4 w-4" />
                Try again
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href="/products">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Products
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
