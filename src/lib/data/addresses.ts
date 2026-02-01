import { Address, AddressInput } from "@/lib/types/address";
import { randomBytes } from "crypto";

const store = new Map<string, Address[]>();

function generateId(): string {
  return randomBytes(8).toString("hex");
}

export async function getAddresses(userId: string): Promise<Address[]> {
  const list = store.get(userId) ?? [];
  return [...list];
}

export async function getAddress(
  userId: string,
  addressId: string
): Promise<Address | null> {
  const list = store.get(userId) ?? [];
  return list.find((a) => a.id === addressId) ?? null;
}

export async function addAddress(
  userId: string,
  input: AddressInput
): Promise<Address> {
  const list = store.get(userId) ?? [];
  const isDefault = input.isDefault ?? list.length === 0;
  if (isDefault) {
    list.forEach((a) => (a.isDefault = false));
  }
  const address: Address = {
    id: generateId(),
    userId,
    label: input.label?.trim(),
    line1: input.line1.trim(),
    line2: input.line2?.trim(),
    city: input.city.trim(),
    state: input.state.trim(),
    zip: input.zip.trim(),
    country: input.country.trim(),
    phone: input.phone?.trim(),
    isDefault,
  };
  list.push(address);
  store.set(userId, list);
  return address;
}

export async function updateAddress(
  userId: string,
  id: string,
  input: AddressInput
): Promise<Address | null> {
  const list = store.get(userId) ?? [];
  const index = list.findIndex((a) => a.id === id);
  if (index === -1) return null;
  const isDefault = input.isDefault ?? list[index].isDefault;
  if (isDefault) {
    list.forEach((a) => (a.isDefault = a.id === id));
  }
  list[index] = {
    ...list[index],
    label: input.label?.trim(),
    line1: input.line1.trim(),
    line2: input.line2?.trim(),
    city: input.city.trim(),
    state: input.state.trim(),
    zip: input.zip.trim(),
    country: input.country.trim(),
    phone: input.phone?.trim(),
    isDefault,
  };
  return list[index];
}

export async function deleteAddress(
  userId: string,
  id: string
): Promise<boolean> {
  const list = store.get(userId) ?? [];
  const index = list.findIndex((a) => a.id === id);
  if (index === -1) return false;
  const wasDefault = list[index].isDefault;
  list.splice(index, 1);
  if (wasDefault && list.length > 0) {
    list[0].isDefault = true;
  }
  store.set(userId, list);
  return true;
}

export async function setDefaultAddress(
  userId: string,
  id: string
): Promise<boolean> {
  const list = store.get(userId) ?? [];
  const addr = list.find((a) => a.id === id);
  if (!addr) return false;
  list.forEach((a) => (a.isDefault = a.id === id));
  return true;
}
