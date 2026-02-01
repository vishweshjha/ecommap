"use server";

import { getSession } from "@/lib/auth/session";
import { getAddresses, addAddress } from "@/lib/data/addresses";
import {
  setCheckoutShippingAddressId,
  setCheckoutGuestAddress,
  setCheckoutShippingMethod,
  clearCheckoutSession,
} from "@/lib/auth/checkout-session";
import type { AddressInput } from "@/lib/types/address";

export type CheckoutAddressResult =
  | { success: true }
  | { success: false; error: string };

function parseAddressFromFormData(formData: FormData): AddressInput | null {
  const line1 = formData.get("line1") as string | null;
  const city = formData.get("city") as string | null;
  const state = formData.get("state") as string | null;
  const zip = formData.get("zip") as string | null;
  const country = formData.get("country") as string | null;

  if (!line1?.trim() || !city?.trim() || !state?.trim() || !zip?.trim() || !country?.trim()) {
    return null;
  }

  return {
    label: (formData.get("label") as string)?.trim() || undefined,
    line1: line1.trim(),
    line2: (formData.get("line2") as string)?.trim() || undefined,
    city: city.trim(),
    state: state.trim(),
    zip: zip.trim(),
    country: country.trim(),
    phone: (formData.get("phone") as string)?.trim() || undefined,
    isDefault: formData.get("isDefault") === "on",
  };
}

/** Save a saved address ID to checkout session (logged-in user). */
export async function saveCheckoutShippingAddressId(
  addressId: string
): Promise<CheckoutAddressResult> {
  const session = await getSession();
  if (!session) return { success: false, error: "Please log in to use a saved address." };

  const addresses = await getAddresses(session.userId);
  const found = addresses.some((a) => a.id === addressId);
  if (!found) return { success: false, error: "Address not found." };

  await setCheckoutShippingAddressId(addressId);
  return { success: true };
}

/** Save a new/guest address to checkout session (no account or inline new address). */
export async function saveCheckoutGuestAddress(
  formData: FormData
): Promise<CheckoutAddressResult> {
  const address = parseAddressFromFormData(formData);
  if (!address) {
    return { success: false, error: "Please fill in line 1, city, state, zip, and country." };
  }

  await setCheckoutGuestAddress(address);
  return { success: true };
}

/** Add a new address to account and set it as checkout shipping address (logged-in user). */
export async function addAddressAndSelectForCheckout(
  formData: FormData
): Promise<CheckoutAddressResult & { addressId?: string }> {
  const session = await getSession();
  if (!session) return { success: false, error: "Please log in to add an address." };

  const address = parseAddressFromFormData(formData);
  if (!address) {
    return { success: false, error: "Please fill in line 1, city, state, zip, and country." };
  }

  const newAddress = await addAddress(session.userId, address);
  await setCheckoutShippingAddressId(newAddress.id);
  return { success: true, addressId: newAddress.id };
}

export type CheckoutShippingResult =
  | { success: true }
  | { success: false; error: string };

/** Save selected shipping method to checkout session. */
export async function saveCheckoutShippingMethodAction(
  methodId: string,
  costCents: number
): Promise<CheckoutShippingResult> {
  if (!methodId?.trim() || typeof costCents !== "number" || costCents < 0) {
    return { success: false, error: "Invalid shipping method." };
  }
  await setCheckoutShippingMethod(methodId, costCents);
  return { success: true };
}

export async function clearCheckoutSessionAction(): Promise<void> {
  await clearCheckoutSession();
}
