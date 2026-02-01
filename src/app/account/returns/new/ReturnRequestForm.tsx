"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { OrderItem } from "@/lib/types/order";
import type { ReturnReason } from "@/lib/types/return";
import { submitReturnAction } from "../actions";

interface ReturnRequestFormProps {
  orderId: string;
  orderItems: OrderItem[];
  reasons: ReturnReason[];
}

export default function ReturnRequestForm({
  orderId,
  orderItems,
  reasons,
}: ReturnRequestFormProps) {
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState<number>(0);
  const [reasonId, setReasonId] = useState<string>(reasons[0]?.id ?? "");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const item = orderItems[selectedItem];
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!item) return;
    setError(null);
    setLoading(true);
    const result = await submitReturnAction(
      orderId,
      {
        productId: item.productId,
        size: item.size,
        color: item.color,
      },
      reasonId
    );
    setLoading(false);
    if (result.success) {
      router.push("/account/returns");
      router.refresh();
    } else {
      setError(result.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-neutral-900 mb-2">
          Select item to return
        </label>
        <select
          value={selectedItem}
          onChange={(e) => setSelectedItem(parseInt(e.target.value, 10))}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
        >
          {orderItems.map((it, idx) => (
            <option key={idx} value={idx}>
              {it.name} × {it.quantity}
              {it.size && ` · ${it.size}`}
              {it.color && ` · ${it.color}`}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-neutral-900 mb-2">
          Reason
        </label>
        <select
          value={reasonId}
          onChange={(e) => setReasonId(e.target.value)}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
        >
          {reasons.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase hover:bg-neutral-800 disabled:opacity-60 rounded-lg"
      >
        {loading ? "Submitting…" : "Submit return request"}
      </button>
    </form>
  );
}
