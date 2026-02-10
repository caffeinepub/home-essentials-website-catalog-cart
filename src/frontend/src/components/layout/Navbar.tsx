import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingCart, Menu, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useCart } from '../../cart/useCart';
import { useCategories } from '../../hooks/useCatalog';
import { PROJECT_CONFIG } from '../../config/projectIdentity';

export default function Navbar() {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { data: categories } = useCategories();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 font-serif text-xl font-semibold">
            <Home className="h-5 w-5" />
            <span className="hidden sm:inline">{PROJECT_CONFIG.displayName}</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/products"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              All Products
            </Link>
            {categories?.slice(0, 3).map((category) => (
              <Link
                key={category.id.toString()}
                to="/products"
                search={{ categoryId: category.id.toString() }}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => navigate({ to: '/cart' })}
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                {totalItems}
              </span>
            )}
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-6">
                <Link
                  to="/products"
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  All Products
                </Link>
                {categories?.map((category) => (
                  <Link
                    key={category.id.toString()}
                    to="/products"
                    search={{ categoryId: category.id.toString() }}
                    className="text-sm font-medium transition-colors hover:text-primary"
                  >
                    {category.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
