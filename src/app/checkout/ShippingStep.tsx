"use client";

import { useState } from "react";
import type { ShippingMethod } from "@/lib/types/order";
import type { CheckoutSession } from "@/lib/auth/checkout-session";
import { saveCheckoutShippingMethodAction } from "./actions";
import { formatPrice } from "@/lib/utils/format";

interface ShippingStepProps {
  rates: ShippingMethod[];
  checkoutSession: CheckoutSession;
  onContinue: () => void;
}

export default function ShippingStep({
  rates,
  checkoutSession,
  onContinue,
}: ShippingStepProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    checkoutSession.shippingMethodId ?? rates[0]?.id ?? null
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const selected = rates.find((r) => r.id === selectedId);

  const handleContinue = async () => {
    if (!selected) {
      setError("Please select a shipping method.");
      return;
    }
    setError(null);
    setSaving(true);
    const result = await saveCheckoutShippingMethodAction(selected.id, selected.priceCents);
    setSaving(false);
    if (result.success) onContinue();
    else setError(result.error);
  };

  return (
    <section className="p-6 border border-neutral-200 rounded-lg">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">
        Shipping method
      </h2>

      {error && (
        <div
          className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
          role="alert"
        >
          {error}
        </div>
      )}

      <ul className="space-y-3 mb-6">
        {rates.map((method) => (
          <li key={method.id}>
            <label className="flex gap-3 p-4 border border-neutral-200 rounded-lg cursor-pointer hover:bg-neutral-50/50 has-[input:checked]:border-neutral-900 has-[input:checked]:ring-1 has-[input:checked]:ring-neutral-900">
              <input
                type="radio"
                name="shipping-method"
                value={method.id}
                checked={selectedId === method.id}
                onChange={() => {
                  setSelectedId(method.id);
                  setError(null);
                }}
                className="mt-1 w-4 h-4 border-neutral-300 text-neutral-900 focus:ring-neutral-900"
              />
              <div className="flex-1 min-w-0">
                <span className="font-medium text-neutral-900">{method.name}</span>
                {method.description && (
                  <span className="text-neutral-500 text-sm ml-2">
                    {method.description}
                  </span>
                )}
                <p className="text-sm text-neutral-600 mt-0.5">
                  {method.deliveryEstimate}
                </p>
              </div>
              <span className="font-medium text-neutral-900 shrink-0">
                {formatPrice(method.priceCents / 100)}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={handleContinue}
        disabled={saving}
        className="px-6 py-3 bg-neutral-900 text-white text-sm font-medium tracking-wide uppercase hover:bg-neutral-800 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors"
      >
        {saving ? "Saving…" : "Continue to payment"}
      </button>
    </section>
  );
}
