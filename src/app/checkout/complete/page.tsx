import { redirect } from "next/navigation";
import { createOrderAfterPaymentAction } from "../payment-actions";
import { getOrderByPaymentIntentId } from "@/lib/data/orders";

/** Stripe redirects here after payment. Create order if not already (e.g. by webhook) and redirect to order confirmation. */
export default async function CheckoutCompletePage({
  searchParams,
}: {
  searchParams: Promise<{ payment_intent?: string }>;
}) {
  const params = await searchParams;
  const paymentIntentId = params.payment_intent;
  if (!paymentIntentId) redirect("/checkout");

  const result = await createOrderAfterPaymentAction(paymentIntentId);
  if (result.success) redirect(`/orders/${result.orderId}`);

  const existing = await getOrderByPaymentIntentId(paymentIntentId);
  if (existing) redirect(`/orders/${existing.id}`);

  redirect("/checkout?error=payment");
}
