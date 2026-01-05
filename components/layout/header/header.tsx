"use client";

import Link from "next/link";

import { Home, Package } from "lucide-react";

import { ThemeToggle } from "@/components/layout/header/theme-toggle";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <Package className="h-6 w-6" />
            <span className="hidden sm:inline">Product Analytics</span>
          </Link>

          <nav className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Home
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/products">
                <Package className="mr-2 h-4 w-4" />
                Products
              </Link>
            </Button>
          </nav>
        </div>

        <ThemeToggle />
      </div>
    </header>
  );
}
