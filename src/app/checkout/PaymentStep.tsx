"use client";

import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import type { CartItem } from "@/lib/types/cart";
import {
  createPaymentIntentAction,
  createOrderAfterPaymentAction,
} from "./payment-actions";

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

interface PaymentStepProps {
  email: string;
  items: CartItem[];
  onSuccess: (orderId: string) => void;
  onError: (message: string) => void;
}

function PaymentForm({
  clientSecret,
  paymentIntentId,
  onSuccess,
  onError,
}: {
  clientSecret: string;
  paymentIntentId: string;
  onSuccess: (orderId: string) => void;
  onError: (message: string) => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setLoading(true);
    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin + "/checkout/complete",
          receipt_email: undefined,
        },
      });
      if (error) {
        onError(error.message ?? "Payment failed.");
        setLoading(false);
        return;
      }
      const result = await createOrderAfterPaymentAction(paymentIntentId);
      if (result.success) {
        onSuccess(result.orderId);
      } else {
        onError(result.error);
      }
    } catch {
      onError("Something went wrong.");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement />
      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full py-3.5 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase hover:bg-neutral-800 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors"
      >
        {loading ? "Processing…" : "Pay now"}
      </button>
    </form>
  );
}

export default function PaymentStep({
  email,
  items,
  onSuccess,
  onError,
}: PaymentStepProps) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);

  const handleCreatePayment = async () => {
    if (!email?.trim()) {
      onError("Please enter your email.");
      return;
    }
    setInitError(null);
    setLoading(true);
    const result = await createPaymentIntentAction({ items, email });
    setLoading(false);
    if (!result.success) {
      setInitError(result.error);
      onError(result.error);
      return;
    }
    setClientSecret(result.clientSecret);
    setPaymentIntentId(result.paymentIntentId);
  };

  const handleDemoComplete = async () => {
    if (!paymentIntentId) return;
    setLoading(true);
    const result = await createOrderAfterPaymentAction(paymentIntentId);
    setLoading(false);
    if (result.success) onSuccess(result.orderId);
    else onError(result.error);
  };

  if (clientSecret && paymentIntentId) {
    if (clientSecret === "demo") {
      return (
        <section className="p-6 border border-neutral-200 rounded-lg">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">
            Payment (demo)
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            No Stripe key configured. Complete the demo order.
          </p>
          <button
            type="button"
            onClick={handleDemoComplete}
            disabled={loading}
            className="w-full py-3.5 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase hover:bg-neutral-800 disabled:opacity-60 rounded-lg"
          >
            {loading ? "Creating order…" : "Complete demo order"}
          </button>
        </section>
      );
    }

    if (stripePromise) {
      return (
        <section className="p-6 border border-neutral-200 rounded-lg">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">
            Payment
          </h2>
          <Elements
            stripe={stripePromise}
            options={{
              clientSecret,
              appearance: { theme: "stripe" },
            }}
          >
            <PaymentForm
              clientSecret={clientSecret}
              paymentIntentId={paymentIntentId}
              onSuccess={onSuccess}
              onError={onError}
            />
          </Elements>
        </section>
      );
    }

    return (
      <section className="p-6 border border-neutral-200 rounded-lg">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">
          Payment
        </h2>
        <p className="text-sm text-neutral-600 mb-4">
          Stripe is not configured. Use demo mode.
        </p>
        <button
          type="button"
          onClick={handleDemoComplete}
          disabled={loading}
          className="w-full py-3.5 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase hover:bg-neutral-800 disabled:opacity-60 rounded-lg"
        >
          {loading ? "Creating order…" : "Complete demo order"}
        </button>
      </section>
    );
  }

  return (
    <section className="p-6 border border-neutral-200 rounded-lg">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">
        Payment
      </h2>
      {initError && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {initError}
        </div>
      )}
      <p className="text-sm text-neutral-600 mb-4">
        Click below to proceed to payment. Your email: <strong>{email || "—"}</strong>
      </p>
      <button
        type="button"
        onClick={handleCreatePayment}
        disabled={loading || !email?.trim()}
        className="w-full py-3.5 bg-neutral-900 text-white text-sm font-medium tracking-widest uppercase hover:bg-neutral-800 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg"
      >
        {loading ? "Preparing…" : "Place order"}
      </button>
    </section>
  );
}
