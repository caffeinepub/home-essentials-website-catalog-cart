export interface CartItem {
  productId: bigint;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  affiliateUrl?: string;
}

export interface CartState {
  items: CartItem[];
}
