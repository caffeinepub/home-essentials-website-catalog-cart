import { Link } from '@tanstack/react-router';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function CheckoutSuccessPage() {
  return (
    <div className="container py-12 md:py-24">
      <Card className="max-w-2xl mx-auto text-center">
        <CardContent className="py-12">
          <CheckCircle2 className="h-20 w-20 mx-auto mb-6 text-accent" />
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Thank You for Shopping!
          </h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Your cart has been cleared. Complete your purchases on the retailer websites you visited.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/products">Continue Shopping</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
