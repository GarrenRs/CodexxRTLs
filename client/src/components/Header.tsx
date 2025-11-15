import { Search } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Header() {
  const [location] = useLocation();
  const [searchExpanded, setSearchExpanded] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo - Right side for RTL */}
          <Link href="/">
            <div className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 transition-all cursor-pointer" data-testid="link-home">
              <div className="flex flex-col items-end text-right">
                <span className="text-xl font-bold text-primary">Codexx</span>
                <span className="text-xs text-muted-foreground">مجلة علم العقل</span>
              </div>
            </div>
          </Link>

          {/* Navigation - Center-Right */}
          <nav className="hidden md:flex items-center gap-2 flex-1 justify-center">
            <Link href="/">
              <Button
                variant={location === "/" ? "secondary" : "ghost"}
                size="sm"
                className="font-medium"
                data-testid="nav-home"
              >
                الرئيسية
              </Button>
            </Link>
            <Link href="/categories">
              <Button
                variant={location.startsWith("/category") ? "secondary" : "ghost"}
                size="sm"
                className="font-medium"
                data-testid="nav-categories"
              >
                الفئات
              </Button>
            </Link>
            <Link href="/about">
              <Button
                variant={location === "/about" ? "secondary" : "ghost"}
                size="sm"
                className="font-medium"
                data-testid="nav-about"
              >
                عن المجلة
              </Button>
            </Link>
          </nav>

          {/* Search - Left side for RTL */}
          <div className="flex items-center gap-2">
            {searchExpanded ? (
              <div className="flex items-center gap-2">
                <Input
                  type="search"
                  placeholder="البحث في المقالات..."
                  className="w-48 md:w-64 border-primary/30 focus:border-primary"
                  dir="rtl"
                  data-testid="input-search"
                  onClick={() => window.location.href = "/search"}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchExpanded(false)}
                  data-testid="button-close-search"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchExpanded(true)}
                data-testid="button-open-search"
              >
                <Search className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
