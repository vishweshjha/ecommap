import { cookies } from "next/headers";
import type { AddressInput } from "@/lib/types/address";

const CHECKOUT_COOKIE = "checkout";
const MAX_AGE = 60 * 60 * 2; // 2 hours

export interface CheckoutSession {
  shippingAddressId?: string;
  guestAddress?: AddressInput;
  shippingMethodId?: string;
  shippingCostCents?: number;
}

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: MAX_AGE,
};

export async function getCheckoutSession(): Promise<CheckoutSession> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(CHECKOUT_COOKIE)?.value;
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as CheckoutSession;
    return {
      shippingAddressId: typeof parsed.shippingAddressId === "string" ? parsed.shippingAddressId : undefined,
      guestAddress: parsed.guestAddress && typeof parsed.guestAddress === "object" ? (parsed.guestAddress as AddressInput) : undefined,
      shippingMethodId: typeof parsed.shippingMethodId === "string" ? parsed.shippingMethodId : undefined,
      shippingCostCents: typeof parsed.shippingCostCents === "number" ? parsed.shippingCostCents : undefined,
    };
  } catch {
    return {};
  }
}

async function setCheckoutSession(session: CheckoutSession): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(CHECKOUT_COOKIE, JSON.stringify(session), cookieOptions);
}

export async function setCheckoutShippingAddressId(addressId: string): Promise<void> {
  const current = await getCheckoutSession();
  await setCheckoutSession({
    ...current,
    shippingAddressId: addressId,
    guestAddress: undefined,
  });
}

export async function setCheckoutGuestAddress(address: AddressInput): Promise<void> {
  const current = await getCheckoutSession();
  await setCheckoutSession({
    ...current,
    guestAddress: address,
    shippingAddressId: undefined,
  });
}

export async function setCheckoutShippingMethod(
  methodId: string,
  costCents: number
): Promise<void> {
  const current = await getCheckoutSession();
  await setCheckoutSession({
    ...current,
    shippingMethodId: methodId,
    shippingCostCents: costCents,
  });
}

export async function clearCheckoutSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(CHECKOUT_COOKIE);
}
