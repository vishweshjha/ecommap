"use server";

import { getSession } from "@/lib/auth/session";
import {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "@/lib/data/addresses";
import type { AddressInput } from "@/lib/types/address";

export type AddressActionResult =
  | { success: true }
  | { success: false; error: string };

export async function getAddressesAction(): Promise<
  { success: true; addresses: Awaited<ReturnType<typeof getAddresses>> } | { success: false; error: string }
> {
  const session = await getSession();
  if (!session) return { success: false, error: "Please log in." };
  const addresses = await getAddresses(session.userId);
  return { success: true, addresses };
}

export async function addAddressAction(
  formData: FormData
): Promise<AddressActionResult> {
  const session = await getSession();
  if (!session) return { success: false, error: "Please log in." };

  const line1 = formData.get("line1") as string | null;
  const city = formData.get("city") as string | null;
  const state = formData.get("state") as string | null;
  const zip = formData.get("zip") as string | null;
  const country = formData.get("country") as string | null;

  if (!line1?.trim()) return { success: false, error: "Address line 1 is required." };
  if (!city?.trim()) return { success: false, error: "City is required." };
  if (!state?.trim()) return { success: false, error: "State is required." };
  if (!zip?.trim()) return { success: false, error: "ZIP code is required." };
  if (!country?.trim()) return { success: false, error: "Country is required." };

  const input: AddressInput = {
    label: (formData.get("label") as string)?.trim(),
    line1: line1.trim(),
    line2: (formData.get("line2") as string)?.trim(),
    city: city.trim(),
    state: state.trim(),
    zip: zip.trim(),
    country: country.trim(),
    phone: (formData.get("phone") as string)?.trim(),
    isDefault: formData.get("isDefault") === "on",
  };

  await addAddress(session.userId, input);
  return { success: true };
}

export async function updateAddressAction(
  id: string,
  formData: FormData
): Promise<AddressActionResult> {
  const session = await getSession();
  if (!session) return { success: false, error: "Please log in." };

  const line1 = formData.get("line1") as string | null;
  const city = formData.get("city") as string | null;
  const state = formData.get("state") as string | null;
  const zip = formData.get("zip") as string | null;
  const country = formData.get("country") as string | null;

  if (!line1?.trim()) return { success: false, error: "Address line 1 is required." };
  if (!city?.trim()) return { success: false, error: "City is required." };
  if (!state?.trim()) return { success: false, error: "State is required." };
  if (!zip?.trim()) return { success: false, error: "ZIP code is required." };
  if (!country?.trim()) return { success: false, error: "Country is required." };

  const input: AddressInput = {
    label: (formData.get("label") as string)?.trim(),
    line1: line1.trim(),
    line2: (formData.get("line2") as string)?.trim(),
    city: city.trim(),
    state: state.trim(),
    zip: zip.trim(),
    country: country.trim(),
    phone: (formData.get("phone") as string)?.trim(),
    isDefault: formData.get("isDefault") === "on",
  };

  const updated = await updateAddress(session.userId, id, input);
  if (!updated) return { success: false, error: "Address not found." };
  return { success: true };
}

export async function deleteAddressAction(id: string): Promise<AddressActionResult> {
  const session = await getSession();
  if (!session) return { success: false, error: "Please log in." };
  const ok = await deleteAddress(session.userId, id);
  if (!ok) return { success: false, error: "Address not found." };
  return { success: true };
}

export async function setDefaultAddressAction(id: string): Promise<AddressActionResult> {
  const session = await getSession();
  if (!session) return { success: false, error: "Please log in." };
  const ok = await setDefaultAddress(session.userId, id);
  if (!ok) return { success: false, error: "Address not found." };
  return { success: true };
}
