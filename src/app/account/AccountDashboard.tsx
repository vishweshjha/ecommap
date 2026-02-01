"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { logoutAction } from "./actions";

interface AccountDashboardProps {
  email: string;
  role?: string;
}

export default function AccountDashboard({
  email,
  role,
}: AccountDashboardProps) {
  const router = useRouter();

  const handleLogout = async () => {
    await logoutAction();
    router.push("/");
    router.refresh();
  };

  const links = [
    { href: "/account/orders", label: "Orders", description: "View order history and track shipments." },
    { href: "/account/profile", label: "Profile", description: "Update your name, email, and password." },
    { href: "/account/addresses", label: "Addresses", description: "Manage shipping and billing addresses." },
    { href: "/account/returns", label: "Returns & Refunds", description: "Track return requests and refund status." },
  ];

  if (role === "admin") {
    links.push({
      href: "/admin",
      label: "Admin",
      description: "Manage orders and settings.",
    });
  }

  return (
    <div className="space-y-8">
      <section className="p-6 border border-neutral-200 rounded-lg">
        <h2 className="text-lg font-semibold text-neutral-900 mb-2">Profile</h2>
        <p className="text-sm text-neutral-600">{email}</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block p-6 border border-neutral-200 rounded-lg hover:border-neutral-400 transition-colors"
          >
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">
              {link.label}
            </h2>
            <p className="text-sm text-neutral-600">{link.description}</p>
          </Link>
        ))}
      </div>

      <section className="pt-4">
        <button
          type="button"
          onClick={handleLogout}
          className="px-4 py-2 border border-neutral-600 bg-white text-neutral-900 rounded-lg text-sm font-medium hover:bg-neutral-100 transition-colors"
        >
          Log out
        </button>
      </section>
    </div>
  );
}
