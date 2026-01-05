import { Card, CardContent } from "@/components/ui/card";

interface ErrorStateProps {
  message?: string;
}

export function ErrorState({
  message = "Error loading products. Please try again later.",
}: ErrorStateProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="border-destructive">
        <CardContent className="pt-6">
          <p className="text-destructive">{message}</p>
        </CardContent>
      </Card>
    </div>
  );
}
