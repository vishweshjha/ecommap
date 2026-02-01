import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { getOrderForUser } from "@/lib/data/orders";
import { getReturnsByOrderId } from "@/lib/data/returns";
import { formatPrice } from "@/lib/utils/format";
import { generateSEO } from "@/lib/utils/seo";

type Props = { params: Promise<{ orderId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { orderId } = await params;
  return generateSEO({
    title: `Order ${orderId}`,
    description: "Order details.",
    canonical: `/account/orders/${orderId}`,
  });
}

function formatAddress(addr: {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}) {
  const parts = [addr.line1];
  if (addr.line2) parts.push(addr.line2);
  parts.push(`${addr.city}, ${addr.state} ${addr.zip}`);
  parts.push(addr.country);
  return parts.join(", ");
}

/** Within 30 days and not cancelled/delivered yet. */
function canCancel(order: { status: string; createdAt: string }): boolean {
  if (order.status === "cancelled" || order.status === "delivered") return false;
  const created = new Date(order.createdAt);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 30);
  return created >= cutoff;
}

/** Delivered and within return window (e.g. 30 days). */
function canReturn(order: { status: string; createdAt: string }): boolean {
  if (order.status !== "delivered" && order.status !== "shipped") return false;
  const created = new Date(order.createdAt);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 30);
  return created >= cutoff;
}

export default async function OrderDetailPage({ params }: Props) {
  const { orderId } = await params;
  const session = await getSession();
  if (!session) notFound();

  const order = await getOrderForUser(session.userId, orderId);
  if (!order) notFound();

  const returnsList = await getReturnsByOrderId(session.userId, orderId);
  const showCancel = canCancel(order);
  const showReturn = canReturn(order);

  return (
    <div className="container py-8 lg:py-12 max-w-3xl">
      <Link
        href="/account/orders"
        className="text-sm text-neutral-600 hover:text-neutral-900 mb-6 inline-block"
      >
        ← Back to orders
      </Link>
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-2"
      >
        Order {order.id}
      </h1>
      <p className="text-sm text-neutral-600 mb-8">
        Placed on {new Date(order.createdAt).toLocaleDateString()} · Status:{" "}
        <span className="capitalize font-medium">{order.status}</span>
      </p>

      <section className="border border-neutral-200 rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">
          Items
        </h2>
        <ul className="space-y-4">
          {order.items.map((item, idx) => (
            <li key={idx} className="flex gap-3">
              <div className="relative w-16 h-20 shrink-0 overflow-hidden bg-neutral-200 rounded">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-neutral-900">{item.name}</p>
                <p className="text-xs text-neutral-500">
                  {(item.salePriceCents ?? item.priceCents) / 100} × {item.quantity}
                  {item.size && ` · ${item.size}`}
                  {item.color && ` · ${item.color}`}
                </p>
              </div>
              <p className="text-sm font-medium text-neutral-900 shrink-0">
                {formatPrice(
                  ((item.salePriceCents ?? item.priceCents) * item.quantity) / 100
                )}
              </p>
            </li>
          ))}
        </ul>
        <div className="flex justify-between text-sm text-neutral-600 border-t border-neutral-200 pt-4 mt-4">
          <span>Subtotal</span>
          <span>{formatPrice(order.subtotalCents / 100)}</span>
        </div>
        <div className="flex justify-between text-sm text-neutral-600 mt-2">
          <span>Shipping</span>
          <span>{formatPrice(order.shippingCents / 100)}</span>
        </div>
        <div className="flex justify-between text-sm font-medium text-neutral-900 mt-2">
          <span>Total</span>
          <span>{formatPrice(order.totalCents / 100)}</span>
        </div>
      </section>

      <section className="border border-neutral-200 rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-2">
          Invoice
        </h2>
        <p className="text-sm text-neutral-600">
          Order ID: <span className="font-mono">{order.id}</span>
        </p>
        <p className="text-sm text-neutral-600">
          Date: {new Date(order.createdAt).toLocaleString()}
        </p>
        <p className="text-sm text-neutral-600 capitalize">
          Payment: {order.paymentStatus}
        </p>
      </section>

      {order.trackingNumber && (
        <section className="border border-neutral-200 rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-2">
            Tracking
          </h2>
          {order.trackingUrl ? (
            <a
              href={order.trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-900 underline hover:no-underline"
            >
              Track shipment — {order.trackingNumber}
            </a>
          ) : (
            <p className="text-sm text-neutral-600">
              Tracking number: {order.trackingNumber}
            </p>
          )}
        </section>
      )}

      <section className="border border-neutral-200 rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-2">
          Shipping address
        </h2>
        <p className="text-sm text-neutral-600">
          {formatAddress(order.shippingAddress)}
        </p>
        <p className="text-sm text-neutral-500 mt-1">
          {order.shippingMethodName} — {order.deliveryEstimate}
        </p>
      </section>

      {returnsList.length > 0 && (
        <section className="border border-neutral-200 rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-2">
            Returns
          </h2>
          <ul className="space-y-2 text-sm text-neutral-600">
            {returnsList.map((r) => (
              <li key={r.id}>
                {r.reasonLabel} —{" "}
                <span className="capitalize">{r.status}</span>
                {r.refundStatus !== "pending" && (
                  <> · Refund: <span className="capitalize">{r.refundStatus}</span></>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="flex flex-wrap gap-3">
        {showCancel && (
          <Link
            href={`/account/orders/${orderId}/cancel`}
            className="inline-flex px-4 py-2 border border-red-600 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50"
          >
            Cancel order
          </Link>
        )}
        {showReturn && (
          <Link
            href={`/account/returns/new?orderId=${orderId}`}
            className="inline-flex px-4 py-2 border-2 border-neutral-800 bg-white text-neutral-900 text-sm font-medium rounded-lg hover:bg-neutral-50"
          >
            Request return
          </Link>
        )}
      </div>
    </div>
  );
}
