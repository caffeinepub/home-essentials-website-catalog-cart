import { useNavigate } from '@tanstack/react-router';
import { ExternalLink, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useCart } from '../cart/useCart';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();

  if (items.length === 0) {
    navigate({ to: '/cart' });
    return null;
  }

  const handleBuyItem = (affiliateUrl: string) => {
    window.open(affiliateUrl, '_blank', 'noopener,noreferrer');
  };

  const handleFinishShopping = () => {
    clearCart();
    navigate({ to: '/checkout/success' });
  };

  return (
    <div className="container py-8 md:py-12">
      <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">Review Your Items</h1>
      <p className="text-muted-foreground mb-8">
        Click on each item below to complete your purchase on the retailer's website
      </p>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const hasAffiliateUrl = item.affiliateUrl && item.affiliateUrl.trim() !== '';
            
            return (
              <Card key={item.productId.toString()}>
                <CardContent className="p-4 md:p-6">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden bg-muted">
                      <img
                        src={item.imageUrl || '/assets/generated/product-placeholder.dim_800x800.png'}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        ${item.price.toFixed(2)} × {item.quantity}
                      </p>
                      <p className="font-semibold mb-4">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      
                      {hasAffiliateUrl ? (
                        <Button 
                          size="sm" 
                          className="w-full sm:w-auto"
                          onClick={() => handleBuyItem(item.affiliateUrl!)}
                        >
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Buy on Retailer
                        </Button>
                      ) : (
                        <Alert>
                          <AlertDescription className="text-xs">
                            Purchase link unavailable for this item
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Purchase Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {items.map((item) => (
                  <div key={item.productId.toString()} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <Alert>
                <ShoppingBag className="h-4 w-4" />
                <AlertDescription className="text-xs">
                  Complete your purchases on each retailer's website. Once done, click below to clear your cart.
                </AlertDescription>
              </Alert>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full"
                onClick={handleFinishShopping}
              >
                Done Shopping
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
