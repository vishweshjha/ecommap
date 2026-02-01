import type { ShippingMethod } from "@/lib/types/order";

/** Backend-driven shipping rates. In production, call carrier API or DB. */
export async function getShippingRates(): Promise<ShippingMethod[]> {
  return [
    {
      id: "standard",
      name: "Standard",
      description: "Ground shipping",
      priceCents: 599,
      deliveryEstimate: "5–7 business days",
      minDays: 5,
      maxDays: 7,
    },
    {
      id: "express",
      name: "Express",
      description: "Faster delivery",
      priceCents: 1299,
      deliveryEstimate: "2–3 business days",
      minDays: 2,
      maxDays: 3,
    },
    {
      id: "overnight",
      name: "Overnight",
      description: "Next business day",
      priceCents: 2499,
      deliveryEstimate: "1 business day",
      minDays: 1,
      maxDays: 1,
    },
  ];
}

export async function getShippingMethodById(
  id: string
): Promise<ShippingMethod | null> {
  const rates = await getShippingRates();
  return rates.find((r) => r.id === id) ?? null;
}
