"use server";

import Stripe from "stripe";
import { getSession } from "@/lib/auth/session";
import { getCheckoutSession } from "@/lib/auth/checkout-session";
import { getAddress } from "@/lib/data/addresses";
import { getShippingMethodById } from "@/lib/data/shipping";
import { createOrder } from "@/lib/data/orders";
import {
  setPendingOrder,
  getPendingOrder,
  deletePendingOrder,
} from "@/lib/data/pending-orders";
import type { CartItem } from "@/lib/types/cart";
import type { OrderItem, OrderShippingAddress } from "@/lib/types/order";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;

function cartToOrderItems(items: CartItem[]): OrderItem[] {
  return items.map((item) => ({
    productId: item.productId,
    slug: item.slug,
    category: item.category,
    name: item.name,
    priceCents: Math.round((item.salePrice ?? item.price) * 100),
    salePriceCents: item.salePrice != null ? Math.round(item.salePrice * 100) : undefined,
    quantity: item.quantity,
    size: item.size,
    color: item.color,
    image: item.image,
  }));
}

function toShippingAddress(
  line1: string,
  line2: string | undefined,
  city: string,
  state: string,
  zip: string,
  country: string,
  phone: string | undefined
): OrderShippingAddress {
  return { line1, line2: line2 || undefined, city, state, zip, country, phone };
}

export type CreatePaymentIntentResult =
  | { success: true; clientSecret: string; paymentIntentId: string }
  | { success: false; error: string };

/** Create Stripe PaymentIntent and store pending order. No sensitive data returned except clientSecret for Stripe Elements. */
export async function createPaymentIntentAction(params: {
  items: CartItem[];
  email: string;
}): Promise<CreatePaymentIntentResult> {
  const { items, email } = params;
  if (!items?.length || !email?.trim()) {
    return { success: false, error: "Cart and email are required." };
  }

  const session = await getSession();
  const checkoutSession = await getCheckoutSession();

  let shippingAddress: OrderShippingAddress;
  if (checkoutSession.shippingAddressId && session) {
    const addr = await getAddress(session.userId, checkoutSession.shippingAddressId);
    if (!addr) return { success: false, error: "Shipping address not found." };
    shippingAddress = toShippingAddress(
      addr.line1,
      addr.line2,
      addr.city,
      addr.state,
      addr.zip,
      addr.country,
      addr.phone
    );
  } else if (checkoutSession.guestAddress) {
    const g = checkoutSession.guestAddress;
    shippingAddress = toShippingAddress(
      g.line1,
      g.line2,
      g.city,
      g.state,
      g.zip,
      g.country,
      g.phone
    );
  } else {
    return { success: false, error: "Please complete the address step." };
  }

  const shippingCents = checkoutSession.shippingCostCents ?? 0;
  const shippingMethodId = checkoutSession.shippingMethodId ?? "standard";
  const method = await getShippingMethodById(shippingMethodId);
  const shippingMethodName = method?.name ?? "Standard";
  const deliveryEstimate = method?.deliveryEstimate ?? "5–7 business days";

  const orderItems = cartToOrderItems(items);
  const subtotalCents = orderItems.reduce(
    (sum, i) => sum + (i.salePriceCents ?? i.priceCents) * i.quantity,
    0
  );
  const totalCents = subtotalCents + shippingCents;

  const payload = {
    userId: session?.userId ?? null,
    email: email.trim(),
    items: orderItems,
    subtotalCents,
    shippingCents,
    shippingMethodId,
    shippingMethodName,
    deliveryEstimate,
    shippingAddress,
    paymentProvider: "stripe" as const,
    paymentIntentId: "", // set after creating PI
  };

  if (stripe) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: totalCents,
        currency: "usd",
        automatic_payment_methods: { enabled: true },
        metadata: {
          email: payload.email,
          userId: payload.userId ?? "",
        },
      });
      payload.paymentIntentId = paymentIntent.id;
      setPendingOrder(paymentIntent.id, payload);
      return {
        success: true,
        clientSecret: paymentIntent.client_secret!,
        paymentIntentId: paymentIntent.id,
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Payment setup failed.";
      return { success: false, error: message };
    }
  }

  // Demo mode: no Stripe key
  const demoId = "pi_demo_" + Date.now();
  payload.paymentIntentId = demoId;
  setPendingOrder(demoId, payload);
  return {
    success: true,
    clientSecret: "demo",
    paymentIntentId: demoId,
  };
}

export type CreateOrderAfterPaymentResult =
  | { success: true; orderId: string }
  | { success: false; error: string };

/** Create order from pending payload after payment success. Idempotent. */
export async function createOrderAfterPaymentAction(
  paymentIntentId: string
): Promise<CreateOrderAfterPaymentResult> {
  if (!paymentIntentId?.trim()) {
    return { success: false, error: "Invalid payment." };
  }

  const pending = getPendingOrder(paymentIntentId);
  if (!pending) {
    return { success: false, error: "Session expired. Please try again." };
  }

  const { getOrderByPaymentIntentId } = await import("@/lib/data/orders");
  const existing = await getOrderByPaymentIntentId(paymentIntentId);
  if (existing) {
    deletePendingOrder(paymentIntentId);
    return { success: true, orderId: existing.id };
  }

  const order = await createOrder({
    userId: pending.userId,
    email: pending.email,
    items: pending.items,
    subtotalCents: pending.subtotalCents,
    shippingCents: pending.shippingCents,
    shippingMethodId: pending.shippingMethodId,
    shippingMethodName: pending.shippingMethodName,
    deliveryEstimate: pending.deliveryEstimate,
    shippingAddress: pending.shippingAddress,
    paymentProvider: pending.paymentProvider,
    paymentIntentId: pending.paymentIntentId,
  });

  deletePendingOrder(paymentIntentId);
  return { success: true, orderId: order.id };
}
