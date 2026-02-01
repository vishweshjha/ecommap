"use client";

import { useState } from "react";
import type { Address } from "@/lib/types/address";
import type { CheckoutSession } from "@/lib/auth/checkout-session";
import {
  saveCheckoutShippingAddressId,
  saveCheckoutGuestAddress,
  addAddressAndSelectForCheckout,
} from "./actions";
import AddressForm from "@/app/account/addresses/AddressForm";

interface AddressStepProps {
  initialAddresses: Address[];
  checkoutSession: CheckoutSession;
  isLoggedIn: boolean;
  onContinue: () => void;
}

function formatAddressLine(addr: Address): string {
  const parts = [addr.line1];
  if (addr.line2) parts.push(addr.line2);
  parts.push(`${addr.city}, ${addr.state} ${addr.zip}`);
  parts.push(addr.country);
  return parts.join(", ");
}

export default function AddressStep({
  initialAddresses,
  checkoutSession,
  isLoggedIn,
  onContinue,
}: AddressStepProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    checkoutSession.shippingAddressId ?? initialAddresses.find((a) => a.isDefault)?.id ?? initialAddresses[0]?.id ?? null
  );
  const [showAddForm, setShowAddForm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleContinue = async () => {
    if (!selectedId) {
      setError("Please select an address or add a new one.");
      return;
    }
    setError(null);
    setSaving(true);
    const result = await saveCheckoutShippingAddressId(selectedId);
    setSaving(false);
    if (result.success) onContinue();
    else setError(result.error);
  };

  const handleGuestAddressSubmit = async (formData: FormData) => {
    setError(null);
    setSaving(true);
    const result = await saveCheckoutGuestAddress(formData);
    setSaving(false);
    if (result.success) onContinue();
    else setError(result.error);
  };

  const handleAddAddressSubmit = async (formData: FormData) => {
    setError(null);
    setSaving(true);
    const result = await addAddressAndSelectForCheckout(formData);
    setSaving(false);
    if (result.success) {
      setShowAddForm(false);
      if (result.addressId) setSelectedId(result.addressId);
      onContinue();
    } else {
      setError(result.error);
    }
  };

  const hasSavedAddresses = isLoggedIn && initialAddresses.length > 0;
  const showOnlyForm = !hasSavedAddresses;

  return (
    <section className="p-6 border border-neutral-200 rounded-lg">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">
        Shipping address
      </h2>

      {error && (
        <div
          className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
          role="alert"
        >
          {error}
        </div>
      )}

      {showOnlyForm ? (
        <div className="space-y-4">
          <AddressForm
            onSubmit={isLoggedIn ? handleAddAddressSubmit : handleGuestAddressSubmit}
            onCancel={() => {}}
            submitLabel={isLoggedIn ? "Save and use this address" : "Use this address"}
          />
        </div>
      ) : (
        <div className="space-y-4">
          <ul className="space-y-3">
            {initialAddresses.map((addr) => (
              <li key={addr.id}>
                <label className="flex gap-3 p-4 border border-neutral-200 rounded-lg cursor-pointer hover:bg-neutral-50/50 has-[input:checked]:border-neutral-900 has-[input:checked]:ring-1 has-[input:checked]:ring-neutral-900">
                  <input
                    type="radio"
                    name="shipping-address"
                    value={addr.id}
                    checked={selectedId === addr.id}
                    onChange={() => {
                      setSelectedId(addr.id);
                      setError(null);
                    }}
                    className="mt-1 w-4 h-4 border-neutral-300 text-neutral-900 focus:ring-neutral-900"
                  />
                  <div className="flex-1 min-w-0">
                    {addr.label && (
                      <span className="text-sm font-medium text-neutral-700">
                        {addr.label}
                        {addr.isDefault && (
                          <span className="ml-2 text-xs text-neutral-500">Default</span>
                        )}
                      </span>
                    )}
                    <p className="text-sm text-neutral-600 mt-0.5">
                      {formatAddressLine(addr)}
                    </p>
                    {addr.phone && (
                      <p className="text-xs text-neutral-500 mt-1">{addr.phone}</p>
                    )}
                  </div>
                </label>
              </li>
            ))}
          </ul>

          {showAddForm ? (
            <div className="pt-4 border-t border-neutral-200">
              <p className="text-sm font-medium text-neutral-700 mb-3">New address</p>
              <AddressForm
                onSubmit={handleAddAddressSubmit}
                onCancel={() => setShowAddForm(false)}
                submitLabel="Save and use this address"
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowAddForm(true)}
              className="text-sm font-medium text-neutral-900 underline hover:no-underline"
            >
              + Add new address
            </button>
          )}

          <div className="pt-4">
            <button
              type="button"
              onClick={handleContinue}
              disabled={saving}
              className="px-6 py-3 bg-neutral-900 text-white text-sm font-medium tracking-wide uppercase hover:bg-neutral-800 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              {saving ? "Saving…" : "Continue to payment"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
