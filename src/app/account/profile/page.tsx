import { Metadata } from "next";
import Link from "@/components/atoms/Link";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Profile",
  description: "Manage your profile.",
  canonical: "/account/profile",
});

export default function ProfilePage() {
  return (
    <div className="container py-8 lg:py-12">
      <Link href="/account" className="text-sm text-neutral-600 hover:text-neutral-900 mb-6 inline-block">
        ← Back to account
      </Link>
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Profile
      </h1>
      <p className="text-neutral-600">Profile management coming soon.</p>
    </div>
  );
}
