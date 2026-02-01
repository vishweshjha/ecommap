/** Shipping method from backend (rate calculation). */
export interface ShippingMethod {
  id: string;
  name: string;
  description?: string;
  priceCents: number;
  /** Estimated delivery: e.g. "3–5 business days" */
  deliveryEstimate: string;
  /** Min business days */
  minDays?: number;
  /** Max business days */
  maxDays?: number;
}

/** Single line item on an order (snapshot at purchase). */
export interface OrderItem {
  productId: string;
  slug: string;
  category: string;
  name: string;
  priceCents: number;
  salePriceCents?: number;
  quantity: number;
  size?: string;
  color?: string;
  image: string;
}

/** Snapshot of shipping address at order time. */
export interface OrderShippingAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
}

export type OrderStatus =
  | "pending"   // payment not confirmed
  | "paid"     // payment confirmed
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "pending" | "succeeded" | "failed" | "refunded";

export type PaymentProvider = "stripe" | "razorpay";

export interface Order {
  id: string;
  /** User ID if logged in; null for guest. */
  userId: string | null;
  email: string;
  /** Snapshot of items at purchase. */
  items: OrderItem[];
  /** Subtotal in cents. */
  subtotalCents: number;
  /** Shipping cost in cents. */
  shippingCents: number;
  /** Shipping method id at order time. */
  shippingMethodId: string;
  shippingMethodName: string;
  deliveryEstimate: string;
  shippingAddress: OrderShippingAddress;
  /** Total in cents (subtotal + shipping). */
  totalCents: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentProvider?: PaymentProvider;
  /** Provider payment intent / order id. */
  paymentIntentId?: string;
  /** Tracking number when shipped. */
  trackingNumber?: string;
  /** Carrier tracking URL. */
  trackingUrl?: string;
  createdAt: string; // ISO
  updatedAt: string;
}

/** Input to create an order (server-side only). */
export interface CreateOrderInput {
  userId: string | null;
  email: string;
  items: OrderItem[];
  subtotalCents: number;
  shippingCents: number;
  shippingMethodId: string;
  shippingMethodName: string;
  deliveryEstimate: string;
  shippingAddress: OrderShippingAddress;
  paymentProvider: PaymentProvider;
  paymentIntentId: string;
}
