import { randomBytes } from "crypto";
import type { Order, CreateOrderInput } from "@/lib/types/order";

const store = new Map<string, Order[]>();
/** Guest orders keyed by order id for lookup by confirmation page. */
const guestOrders = new Map<string, Order>();

function generateId(): string {
  return "NR-" + Date.now().toString(36).toUpperCase() + randomBytes(4).toString("hex").toUpperCase();
}

function toOrder(input: CreateOrderInput): Order {
  const now = new Date().toISOString();
  const order: Order = {
    id: generateId(),
    userId: input.userId,
    email: input.email,
    items: input.items,
    subtotalCents: input.subtotalCents,
    shippingCents: input.shippingCents,
    shippingMethodId: input.shippingMethodId,
    shippingMethodName: input.shippingMethodName,
    deliveryEstimate: input.deliveryEstimate,
    shippingAddress: input.shippingAddress,
    totalCents: input.subtotalCents + input.shippingCents,
    status: "paid",
    paymentStatus: "succeeded",
    paymentProvider: input.paymentProvider,
    paymentIntentId: input.paymentIntentId,
    createdAt: now,
    updatedAt: now,
  };
  return order;
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const order = toOrder(input);
  if (order.userId) {
    const list = store.get(order.userId) ?? [];
    list.push(order);
    store.set(order.userId, list);
  } else {
    guestOrders.set(order.id, order);
  }
  return order;
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  for (const list of store.values()) {
    const found = list.find((o) => o.id === orderId);
    if (found) return found;
  }
  return guestOrders.get(orderId) ?? null;
}

export async function getOrderByPaymentIntentId(
  paymentIntentId: string
): Promise<Order | null> {
  for (const list of store.values()) {
    const found = list.find((o) => o.paymentIntentId === paymentIntentId);
    if (found) return found;
  }
  for (const order of guestOrders.values()) {
    if (order.paymentIntentId === paymentIntentId) return order;
  }
  return null;
}

export async function getOrdersByUserId(
  userId: string,
  options: { page?: number; pageSize?: number } = {}
): Promise<{ orders: Order[]; total: number }> {
  const list = store.get(userId) ?? [];
  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, options.pageSize ?? 10));
  const total = list.length;
  const start = (page - 1) * pageSize;
  const orders = list
    .slice()
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(start, start + pageSize);
  return { orders, total };
}

export async function updateOrderStatus(
  orderId: string,
  status: Order["status"],
  updates?: { trackingNumber?: string; trackingUrl?: string }
): Promise<Order | null> {
  for (const [userId, list] of store) {
    const idx = list.findIndex((o) => o.id === orderId);
    if (idx !== -1) {
      list[idx].status = status;
      list[idx].updatedAt = new Date().toISOString();
      if (updates?.trackingNumber) list[idx].trackingNumber = updates.trackingNumber;
      if (updates?.trackingUrl) list[idx].trackingUrl = updates.trackingUrl;
      return list[idx];
    }
  }
  const guest = guestOrders.get(orderId);
  if (guest) {
    guest.status = status;
    guest.updatedAt = new Date().toISOString();
    if (updates?.trackingNumber) guest.trackingNumber = updates.trackingNumber;
    if (updates?.trackingUrl) guest.trackingUrl = updates.trackingUrl;
    return guest;
  }
  return null;
}

export async function getOrderForUser(
  userId: string | null,
  orderId: string
): Promise<Order | null> {
  const order = await getOrderById(orderId);
  if (!order) return null;
  if (order.userId) return order.userId === userId ? order : null;
  return order;
}
