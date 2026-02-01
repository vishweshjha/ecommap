import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { getReturnRequestsByUserId } from "@/lib/data/returns";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Returns & Refunds",
  description: "Track your returns and refunds.",
  canonical: "/account/returns",
});

export default async function AccountReturnsPage() {
  const session = await getSession();
  if (!session) redirect("/login?redirectTo=/account/returns");

  const returnsList = await getReturnRequestsByUserId(session.userId);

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
        Returns & Refunds
      </h1>

      {returnsList.length === 0 ? (
        <p className="text-neutral-600 mb-6">
          You have no return requests. Start a return from an order&apos;s detail page.
        </p>
      ) : (
        <ul className="space-y-4">
          {returnsList.map((r) => (
            <li
              key={r.id}
              className="p-4 border border-neutral-200 rounded-lg"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium text-neutral-900">{r.id}</span>
                <span className="text-sm text-neutral-500 capitalize">
                  {r.status}
                </span>
              </div>
              <p className="text-sm text-neutral-600 mt-2">
                Order: {r.orderId} · {r.reasonLabel}
              </p>
              <p className="text-xs text-neutral-500 mt-1 capitalize">
                Refund: {r.refundStatus}
              </p>
            </li>
          ))}
        </ul>
      )}

      <Link
        href="/account/orders"
        className="mt-6 inline-flex items-center justify-center px-6 py-3 border-2 border-neutral-800 bg-white text-neutral-900 text-sm font-medium tracking-widest uppercase hover:bg-neutral-100 rounded-lg"
      >
        View orders
      </Link>
    </div>
  );
}
