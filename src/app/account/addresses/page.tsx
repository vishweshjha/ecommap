import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { getAddresses } from "@/lib/data/addresses";
import AddressManagement from "./AddressManagement";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Addresses",
  description: "Manage your saved addresses.",
  canonical: "/account/addresses",
});

export default async function AddressesPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login?redirectTo=/account/addresses");
  }

  const addresses = await getAddresses(session.userId);

  return (
    <div className="container py-8 lg:py-12">
      <Link
        href="/account"
        className="text-sm text-neutral-600 hover:text-neutral-900 mb-6 inline-block"
      >
        ← Back to account
      </Link>
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Addresses
      </h1>
      <AddressManagement initialAddresses={addresses} />
    </div>
  );
}
