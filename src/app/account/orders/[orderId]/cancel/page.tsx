import { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { getOrderForUser } from "@/lib/data/orders";
import { generateSEO } from "@/lib/utils/seo";
import CancelOrderForm from "./CancelOrderForm";

export const metadata: Metadata = generateSEO({
  title: "Cancel Order",
  description: "Cancel your order.",
  canonical: "/account/orders",
});

type Props = { params: Promise<{ orderId: string }> };

function canCancel(order: { status: string }): boolean {
  return order.status !== "cancelled" && order.status !== "delivered";
}

export default async function CancelOrderPage({ params }: Props) {
  const session = await getSession();
  if (!session) redirect("/login?redirectTo=/account/orders");

  const { orderId } = await params;
  const order = await getOrderForUser(session.userId, orderId);
  if (!order) notFound();
  if (!canCancel(order)) notFound();

  return (
    <div className="container py-8 lg:py-12 max-w-xl">
      <Link
        href={`/account/orders/${orderId}`}
        className="text-sm text-neutral-600 hover:text-neutral-900 mb-6 inline-block"
      >
        ← Back to order
      </Link>
      <h1 className="text-2xl font-semibold text-neutral-900 mb-4">Cancel order</h1>
      <p className="text-neutral-600 mb-6">
        Are you sure you want to cancel order {order.id}? This cannot be undone.
      </p>
      <CancelOrderForm orderId={orderId} />
    </div>
  );
}
