"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cancelOrderAction } from "./actions";

interface CancelOrderFormProps {
  orderId: string;
}

export default function CancelOrderForm({ orderId }: CancelOrderFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const result = await cancelOrderAction(orderId);
    setLoading(false);
    if (result.success) {
      router.push("/account/orders");
      router.refresh();
    } else {
      setError(result.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 disabled:opacity-60"
        >
          {loading ? "Cancelling…" : "Yes, cancel order"}
        </button>
        <Link
          href={`/account/orders/${orderId}`}
          className="px-4 py-2 border border-neutral-600 bg-white text-neutral-900 rounded-lg text-sm font-medium hover:bg-neutral-50"
        >
          Keep order
        </Link>
      </div>
    </form>
  );
}
