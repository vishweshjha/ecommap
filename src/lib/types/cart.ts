export interface CartItem {
  productId: string;
  slug: string;
  category: string;
  name: string;
  price: number;
  salePrice?: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

export interface CartState {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
}
