import type { CartState } from './cartTypes';

const CART_STORAGE_KEY = 'home-essentials-cart';

export function loadCart(): CartState {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return { items: [] };
    
    const parsed = JSON.parse(stored);
    // Convert productId strings back to bigints
    return {
      items: parsed.items.map((item: any) => ({
        ...item,
        productId: BigInt(item.productId),
      })),
    };
  } catch (error) {
    console.error('Failed to load cart:', error);
    return { items: [] };
  }
}

export function saveCart(cart: CartState): void {
  try {
    // Convert bigints to strings for JSON serialization
    const serializable = {
      items: cart.items.map((item) => ({
        ...item,
        productId: item.productId.toString(),
      })),
    };
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serializable));
  } catch (error) {
    console.error('Failed to save cart:', error);
  }
}

export function clearCart(): void {
  try {
    localStorage.removeItem(CART_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear cart:', error);
  }
}

