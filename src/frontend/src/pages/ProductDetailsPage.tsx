import { useParams, useNavigate } from '@tanstack/react-router';
import { ArrowLeft, ShoppingCart, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useProduct } from '../hooks/useCatalog';
import { useCart } from '../cart/useCart';
import QuantitySelector from '../components/products/QuantitySelector';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProductDetailsPage() {
  const { productId } = useParams({ strict: false }) as { productId: string };
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const { data: product, isLoading, error } = useProduct(BigInt(productId));

  const handleAddToCart = () => {
    if (!product) return;
    
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      imageUrl: '/assets/generated/product-placeholder.dim_800x800.png',
      affiliateUrl: product.affiliateUrl,
    });

    navigate({ to: '/cart' });
  };

  const handleBuyNow = () => {
    if (!product?.affiliateUrl) return;
    window.open(product.affiliateUrl, '_blank', 'noopener,noreferrer');
  };

  if (isLoading) {
    return (
      <div className="container py-8 md:py-12">
        <Button variant="ghost" onClick={() => navigate({ to: '/products' })} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Button>
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container py-8 md:py-12">
        <Button variant="ghost" onClick={() => navigate({ to: '/products' })} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Button>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Product not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const hasAffiliateUrl = product.affiliateUrl && product.affiliateUrl.trim() !== '';

  return (
    <div className="container py-8 md:py-12">
      <Button variant="ghost" onClick={() => navigate({ to: '/products' })} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Products
      </Button>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div className="aspect-square overflow-hidden rounded-lg bg-muted">
          <img
            src="/assets/generated/product-placeholder.dim_800x800.png"
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <div className="space-y-4 flex-1">
            <div>
              <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">
                {product.name}
              </h1>
              <p className="text-2xl font-semibold text-primary">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <Separator />

            <div>
              <h2 className="font-semibold mb-2">Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            <Separator />

            <div className="space-y-4">
              {hasAffiliateUrl ? (
                <>
                  <Button 
                    size="lg" 
                    className="w-full" 
                    onClick={handleBuyNow}
                  >
                    <ExternalLink className="mr-2 h-5 w-5" />
                    Buy on Retailer
                  </Button>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">
                        Or add to cart
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Quantity</label>
                    <QuantitySelector value={quantity} onChange={setQuantity} />
                  </div>

                  <Button size="lg" variant="outline" className="w-full" onClick={handleAddToCart}>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add to Cart
                  </Button>
                </>
              ) : (
                <Alert>
                  <AlertDescription>
                    Purchase link is currently unavailable for this product.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </div>

          <div className="mt-8 p-4 bg-muted/50 rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Purchases</span>
              <span className="font-medium">Completed on retailer site</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Returns</span>
              <span className="font-medium">Per retailer policy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
