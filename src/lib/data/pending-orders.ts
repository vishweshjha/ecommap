import type { OrderItem, OrderShippingAddress } from "@/lib/types/order";

export interface PendingOrderPayload {
  userId: string | null;
  email: string;
  items: OrderItem[];
  subtotalCents: number;
  shippingCents: number;
  shippingMethodId: string;
  shippingMethodName: string;
  deliveryEstimate: string;
  shippingAddress: OrderShippingAddress;
  paymentProvider: "stripe" | "razorpay";
  paymentIntentId: string;
}

const store = new Map<string, PendingOrderPayload>();

export function setPendingOrder(
  paymentIntentId: string,
  payload: PendingOrderPayload
): void {
  store.set(paymentIntentId, payload);
}

export function getPendingOrder(
  paymentIntentId: string
): PendingOrderPayload | undefined {
  return store.get(paymentIntentId);
}

export function deletePendingOrder(paymentIntentId: string): void {
  store.delete(paymentIntentId);
}
