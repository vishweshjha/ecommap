import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { createOrder } from "@/lib/data/orders";
import {
  getPendingOrder,
  deletePendingOrder,
} from "@/lib/data/pending-orders";
import { getOrderByPaymentIntentId } from "@/lib/data/orders";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request: NextRequest) {
  if (!stripeSecretKey || !webhookSecret) {
    return NextResponse.json(
      { error: "Webhook not configured" },
      { status: 500 }
    );
  }

  const body = await request.text();
  const sig = request.headers.get("stripe-signature");
  if (!sig) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const stripe = new Stripe(stripeSecretKey);
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    const paymentIntentId = paymentIntent.id;

    const existing = await getOrderByPaymentIntentId(paymentIntentId);
    if (existing) {
      return NextResponse.json({ received: true });
    }

    const pending = getPendingOrder(paymentIntentId);
    if (!pending) {
      return NextResponse.json({ received: true });
    }

    await createOrder({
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
  }

  return NextResponse.json({ received: true });
}
