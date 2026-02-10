import { Link } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { Category } from '../../backend';

interface CategoryGridProps {
  categories?: Category[];
  isLoading?: boolean;
}

export default function CategoryGrid({ categories, isLoading }: CategoryGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <Skeleton className="aspect-[4/3] w-full" />
            <CardContent className="p-4">
              <Skeleton className="h-6 w-2/3" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category) => (
        <Link
          key={category.id.toString()}
          to="/products"
          search={{ categoryId: category.id.toString() }}
        >
          <Card className="group overflow-hidden hover:shadow-soft transition-shadow cursor-pointer">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src="/assets/generated/category-tiles-set.dim_1200x800.png"
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-6">
              <h3 className="font-serif text-xl font-semibold text-center">
                {category.name}
              </h3>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}

