import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { getOrderForUser } from "@/lib/data/orders";
import { formatPrice } from "@/lib/utils/format";
import { generateSEO } from "@/lib/utils/seo";

type Props = { params: Promise<{ orderId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { orderId } = await params;
  return generateSEO({
    title: `Order ${orderId}`,
    description: "Your order confirmation.",
    canonical: `/orders/${orderId}`,
    noIndex: true,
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

export default async function OrderConfirmationPage({ params }: Props) {
  const { orderId } = await params;
  const session = await getSession();
  const order = await getOrderForUser(session?.userId ?? null, orderId);

  if (!order) notFound();

  return (
    <div className="container py-16 lg:py-24 max-w-2xl mx-auto">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-2"
      >
        Thank you for your order
      </h1>
      <p className="text-neutral-600 mb-6">
        We&apos;ve received your order and will send you an email when it ships.
      </p>
      <p className="text-sm font-medium text-neutral-900 mb-8">
        Order number: <span className="tracking-wider">{order.id}</span>
      </p>

      <section className="border border-neutral-200 rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">
          Order summary
        </h2>
        <ul className="space-y-4 mb-6">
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
        <div className="flex justify-between text-sm text-neutral-600 border-t border-neutral-200 pt-4">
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
          Payment status
        </h2>
        <p className="text-sm text-neutral-600 capitalize">
          {order.paymentStatus}
        </p>
      </section>

      <section className="border border-neutral-200 rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-neutral-900 mb-2">
          Shipping details
        </h2>
        <p className="text-sm text-neutral-600 mb-1">
          {order.shippingMethodName} — {order.deliveryEstimate}
        </p>
        <p className="text-sm text-neutral-600">
          {formatAddress(order.shippingAddress)}
        </p>
      </section>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/products/women"
          className="inline-flex justify-center px-6 py-3 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase hover:bg-neutral-800 rounded-lg"
        >
          Continue Shopping
        </Link>
        {session && (
          <Link
            href="/account/orders"
            className="inline-flex justify-center px-6 py-3 border-2 border-neutral-800 bg-white text-neutral-900 text-sm font-medium tracking-widest uppercase hover:bg-neutral-100 rounded-lg"
          >
            View all orders
          </Link>
        )}
      </div>
    </div>
  );
}
