import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCategories, useProducts } from '../hooks/useCatalog';
import ProductGrid from '../components/products/ProductGrid';
import CategoryGrid from '../components/storefront/CategoryGrid';
import { PROJECT_CONFIG } from '../config/projectIdentity';

export default function HomePage() {
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: products, isLoading: productsLoading } = useProducts();

  const featuredProducts = products?.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <img
          src="/assets/generated/home-hero.dim_1600x600.png"
          alt={`${PROJECT_CONFIG.displayName} - Home Essentials`}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/50" />
        <div className="relative container h-full flex items-center">
          <div className="max-w-2xl space-y-6">
            <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight">
              Elevate Your Living Space
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Discover thoughtfully curated home essentials that blend style, comfort, and functionality.
            </p>
            <div className="flex gap-4">
              <Button size="lg" asChild>
                <Link to="/products">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/products">Browse Categories</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Shop by Category
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find everything you need to create a home that reflects your style
            </p>
          </div>
          <CategoryGrid categories={categories} isLoading={categoriesLoading} />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                Featured Products
              </h2>
              <p className="text-muted-foreground">
                Handpicked essentials for your home
              </p>
            </div>
            <Button variant="ghost" asChild className="hidden md:flex">
              <Link to="/products">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ProductGrid products={featuredProducts} isLoading={productsLoading} />
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" asChild>
              <Link to="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-soft">
              <CardContent className="pt-6">
                <h3 className="font-serif text-xl font-semibold mb-2">Quality First</h3>
                <p className="text-muted-foreground">
                  Every product is carefully selected for durability and craftsmanship
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-soft">
              <CardContent className="pt-6">
                <h3 className="font-serif text-xl font-semibold mb-2">Timeless Design</h3>
                <p className="text-muted-foreground">
                  Classic pieces that complement any interior style
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-soft">
              <CardContent className="pt-6">
                <h3 className="font-serif text-xl font-semibold mb-2">Thoughtful Curation</h3>
                <p className="text-muted-foreground">
                  A curated collection of essentials for modern living
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
