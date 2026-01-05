import { Metadata } from "next";

type ProductsLayoutProps = {
  children: React.ReactNode;
};

export const metadata: Metadata = {
  title: "Products",
  description: "Browse, filter, and analyze the full product catalog.",
};

export default function ProductsLayout({ children }: ProductsLayoutProps) {
  return <>{children}</>;
}
