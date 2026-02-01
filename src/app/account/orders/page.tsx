import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { getOrdersByUserId } from "@/lib/data/orders";
import { formatPrice } from "@/lib/utils/format";
import { generateSEO } from "@/lib/utils/seo";
import { unstable_cache } from "next/cache";

export const metadata: Metadata = generateSEO({
  title: "Order History",
  description: "View your order history.",
  canonical: "/account/orders",
});

const PAGE_SIZE = 10;

function getCachedOrders(userId: string, page: number) {
  return unstable_cache(
    async () => getOrdersByUserId(userId, { page, pageSize: PAGE_SIZE }),
    [`orders-${userId}-${page}`],
    { revalidate: 30, tags: [`orders-${userId}`] }
  )();
}

export default async function AccountOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/login?redirectTo=/account/orders");

  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);
  const { orders, total } = await getCachedOrders(session.userId, page);
  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div className="container py-8 lg:py-12">
      <Link
        href="/account"
        className="text-sm text-neutral-600 hover:text-neutral-900 mb-6 inline-block"
      >
        ← Back to account
      </Link>
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Order History
      </h1>

      {orders.length === 0 ? (
        <p className="text-neutral-600 mb-6">You haven&apos;t placed any orders yet.</p>
      ) : (
        <ul className="space-y-4 mb-8">
          {orders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/account/orders/${order.id}`}
                className="block p-4 border border-neutral-200 rounded-lg hover:border-neutral-400 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium text-neutral-900">{order.id}</span>
                  <span className="text-sm text-neutral-500 capitalize">
                    {order.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-sm text-neutral-600">
                  <span>
                    {new Date(order.createdAt).toLocaleDateString()} ·{" "}
                    {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                  </span>
                  <span className="font-medium text-neutral-900">
                    {formatPrice(order.totalCents / 100)}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <nav className="flex items-center gap-2" aria-label="Pagination">
          {page > 1 && (
            <Link
              href={`/account/orders?page=${page - 1}`}
              className="px-4 py-2 border border-neutral-600 bg-white text-neutral-900 rounded-lg text-sm font-medium hover:bg-neutral-50"
            >
              Previous
            </Link>
          )}
          <span className="text-sm text-neutral-600">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/account/orders?page=${page + 1}`}
              className="px-4 py-2 border border-neutral-600 bg-white text-neutral-900 rounded-lg text-sm font-medium hover:bg-neutral-50"
            >
              Next
            </Link>
          )}
        </nav>
      )}

      <Link
        href="/products/women"
        className="mt-6 inline-flex items-center justify-center px-6 py-3 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase hover:bg-neutral-800 rounded-lg"
      >
        Start Shopping
      </Link>
    </div>
  );
}
