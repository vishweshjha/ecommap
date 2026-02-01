import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { getOrderForUser } from "@/lib/data/orders";
import { getReturnReasons } from "@/lib/data/returns";
import { generateSEO } from "@/lib/utils/seo";
import ReturnRequestForm from "./ReturnRequestForm";

export const metadata: Metadata = generateSEO({
  title: "Request Return",
  description: "Submit a return request.",
  canonical: "/account/returns/new",
});

const RETURN_WINDOW_DAYS = 30;

function isEligible(order: { status: string; createdAt: string }): boolean {
  if (order.status !== "delivered" && order.status !== "shipped") return false;
  const created = new Date(order.createdAt);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - RETURN_WINDOW_DAYS);
  return created >= cutoff;
}

export default async function NewReturnPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/login?redirectTo=/account/returns/new");

  const params = await searchParams;
  const orderId = params.orderId;
  if (!orderId) {
    return (
      <div className="container py-8 lg:py-12">
        <Link href="/account/orders" className="text-sm text-neutral-600 hover:text-neutral-900 mb-6 inline-block">
          ← Back to orders
        </Link>
        <h1 className="text-2xl font-semibold text-neutral-900 mb-4">Request return</h1>
        <p className="text-neutral-600">Select an order from your order history to start a return.</p>
        <Link href="/account/orders" className="mt-4 inline-flex px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800">
          View orders
        </Link>
      </div>
    );
  }

  const order = await getOrderForUser(session.userId, orderId);
  if (!order) {
    return (
      <div className="container py-8 lg:py-12">
        <Link href="/account/orders" className="text-sm text-neutral-600 hover:text-neutral-900 mb-6 inline-block">
          ← Back to orders
        </Link>
        <h1 className="text-2xl font-semibold text-neutral-900 mb-4">Order not found</h1>
      </div>
    );
  }

  if (!isEligible(order)) {
    return (
      <div className="container py-8 lg:py-12">
        <Link href={`/account/orders/${orderId}`} className="text-sm text-neutral-600 hover:text-neutral-900 mb-6 inline-block">
          ← Back to order
        </Link>
        <h1 className="text-2xl font-semibold text-neutral-900 mb-4">Not eligible</h1>
        <p className="text-neutral-600">This order is not eligible for return (status or outside return window).</p>
      </div>
    );
  }

  const reasons = await getReturnReasons();

  return (
    <div className="container py-8 lg:py-12 max-w-xl">
      <Link href={`/account/orders/${orderId}`} className="text-sm text-neutral-600 hover:text-neutral-900 mb-6 inline-block">
        ← Back to order
      </Link>
      <h1 className="text-3xl font-sans font-semibold text-neutral-900 mb-8">
        Request return
      </h1>
      <p className="text-neutral-600 mb-6">Order: {order.id}</p>
      <ReturnRequestForm orderId={orderId} orderItems={order.items} reasons={reasons} />
    </div>
  );
}
