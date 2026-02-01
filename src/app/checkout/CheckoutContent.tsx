"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils/format";
import { useState } from "react";
import type { Address } from "@/lib/types/address";
import type { CartItem } from "@/lib/types/cart";
import type { CheckoutSession } from "@/lib/auth/checkout-session";
import type { ShippingMethod } from "@/lib/types/order";
import AddressStep from "./AddressStep";
import ShippingStep from "./ShippingStep";
import PaymentStep from "./PaymentStep";
import { clearCheckoutSessionAction } from "./actions";

const STEPS = [
  { id: 1, label: "Address" },
  { id: 2, label: "Shipping" },
  { id: 3, label: "Payment" },
] as const;

interface CheckoutContentProps {
  initialAddresses: Address[];
  checkoutSession: CheckoutSession;
  isLoggedIn: boolean;
  shippingRates: ShippingMethod[];
}

function OrderSummary({
  items,
  subtotal,
  shippingCents,
  children,
}: {
  items: CartItem[];
  subtotal: number;
  shippingCents?: number;
  children?: React.ReactNode;
}) {
  const total = shippingCents != null ? subtotal + shippingCents / 100 : null;
  return (
    <div className="sticky top-24 p-6 border border-neutral-200 bg-neutral-50 rounded-lg">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">
        Order Summary
      </h2>
      <div className="space-y-4 max-h-64 overflow-y-auto mb-6">
        {items.map((item) => (
          <div
            key={`${item.productId}-${item.size ?? ""}-${item.color ?? ""}`}
            className="flex gap-3"
          >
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
              <p className="text-sm font-medium text-neutral-900 truncate">
                {item.name}
              </p>
              <p className="text-xs text-neutral-500">
                {(item.salePrice ?? item.price) * item.quantity} × {item.quantity}
              </p>
            </div>
            <p className="text-sm font-medium text-neutral-900 shrink-0">
              {formatPrice((item.salePrice ?? item.price) * item.quantity)}
            </p>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-sm text-neutral-600 mb-2">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="flex justify-between text-sm text-neutral-600 mb-2">
        <span>Shipping</span>
        <span>
          {shippingCents != null ? formatPrice(shippingCents / 100) : "—"}
        </span>
      </div>
      {total != null && (
        <div className="flex justify-between text-sm font-medium text-neutral-900 mb-4">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      )}
      {!total && <div className="mb-4" />}
      {children}
    </div>
  );
}

export default function CheckoutContent({
  initialAddresses,
  checkoutSession,
  isLoggedIn,
  shippingRates,
}: CheckoutContentProps) {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const subtotal = items.reduce(
    (sum, i) => sum + (i.salePrice ?? i.price) * i.quantity,
    0
  );
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePaymentSuccess = async (orderId: string) => {
    setLoading(true);
    clearCart();
    await clearCheckoutSessionAction();
    setLoading(false);
    router.push(`/orders/${orderId}`);
  };

  if (items.length === 0 && !loading) {
    return (
      <div className="text-center py-16">
        <p className="text-neutral-600 mb-6">Your cart is empty.</p>
        <Link
          href="/products/women"
          className="inline-flex items-center justify-center px-8 py-3.5 bg-neutral-900 text-white text-xs font-medium tracking-[0.2em] uppercase hover:bg-neutral-800 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Progress indicator */}
      <nav aria-label="Checkout progress" className="flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
                step >= s.id
                  ? "bg-neutral-900 text-white"
                  : "bg-neutral-200 text-neutral-500"
              }`}
            >
              {s.id}
            </div>
            <span
              className={`text-sm font-medium ${
                step >= s.id ? "text-neutral-900" : "text-neutral-500"
              }`}
            >
              {s.label}
            </span>
            {i < STEPS.length - 1 && (
              <span className="mx-2 h-px w-6 bg-neutral-200" aria-hidden />
            )}
          </div>
        ))}
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {step === 1 && (
            <AddressStep
              initialAddresses={initialAddresses}
              checkoutSession={checkoutSession}
              isLoggedIn={isLoggedIn}
              onContinue={() => setStep(2)}
            />
          )}

          {step === 2 && (
            <ShippingStep
              rates={shippingRates}
              checkoutSession={checkoutSession}
              onContinue={() => setStep(3)}
            />
          )}

          {step === 3 && (
            <>
              <section className="p-6 border border-neutral-200 rounded-lg">
                <h2 className="text-lg font-semibold text-neutral-900 mb-4">
                  Contact
                </h2>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                />
              </section>
              {paymentError && (
                <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                  {paymentError}
                </div>
              )}
              <PaymentStep
                email={formData.email}
                items={items}
                onSuccess={handlePaymentSuccess}
                onError={setPaymentError}
              />
            </>
          )}
        </div>

        <div className="lg:col-span-1">
          <OrderSummary
            items={items}
            subtotal={subtotal}
            shippingCents={checkoutSession.shippingCostCents}
          >
            {step === 3 ? (
              <p className="text-sm text-neutral-500">
                Use the Place order button in the payment section to complete your purchase.
              </p>
            ) : null}
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
