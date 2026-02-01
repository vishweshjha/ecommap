import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { generateSEO } from "@/lib/utils/seo";
import AccountDashboard from "./AccountDashboard";

export const metadata: Metadata = generateSEO({
  title: "My Account",
  description: "Manage your account, orders, and preferences.",
  canonical: "/account",
});

export default async function AccountPage() {
  const session = await getSession();
  if (!session) redirect("/login?redirectTo=/account");

  return (
    <div className="container py-8 lg:py-12">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        My Account
      </h1>
      <AccountDashboard email={session.email} role={session.role} />
    </div>
  );
}
