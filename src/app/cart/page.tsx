import { Metadata } from "next";
import CartPage from "./CartPage";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Shopping Cart",
  description: "Review your items and proceed to checkout.",
  canonical: "/cart",
});

export default function CartRoute() {
  return <CartPage />;
}
