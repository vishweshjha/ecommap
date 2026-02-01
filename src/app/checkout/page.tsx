import { Metadata } from "next";
import CheckoutContent from "./CheckoutContent";
import { generateSEO } from "@/lib/utils/seo";
import { getSession } from "@/lib/auth/session";
import { getAddresses } from "@/lib/data/addresses";
import { getCheckoutSession } from "@/lib/auth/checkout-session";
import { getShippingRates } from "@/lib/data/shipping";

export const metadata: Metadata = generateSEO({
  title: "Checkout",
  description: "Complete your order.",
  canonical: "/checkout",
});

export default async function CheckoutPage() {
  const [session, addresses, checkoutSession, shippingRates] = await Promise.all([
    getSession(),
    getSession().then((s) => (s ? getAddresses(s.userId) : [])),
    getCheckoutSession(),
    getShippingRates(),
  ]);
  const addressesList = session ? addresses : [];

  return (
    <div className="container py-8 lg:py-12">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Checkout
      </h1>
      <CheckoutContent
        initialAddresses={addressesList}
        checkoutSession={checkoutSession}
        isLoggedIn={!!session}
        shippingRates={shippingRates}
      />
    </div>
  );
}
