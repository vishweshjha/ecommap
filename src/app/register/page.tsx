import { Metadata } from "next";
import Link from "next/link";
import { createCsrfToken } from "@/lib/auth/csrf";
import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import RegisterForm from "./RegisterForm";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Create account",
  description: "Create an account to manage orders and preferences.",
  canonical: "/register",
});

interface PageProps {
  searchParams: Promise<{ redirectTo?: string }>;
}

export default async function RegisterPage({ searchParams }: PageProps) {
  const session = await getSession();
  if (session) redirect("/account");

  const { redirectTo } = await searchParams;
  const csrfToken = await createCsrfToken();

  return (
    <div className="container py-12 lg:py-20">
      <div className="max-w-md mx-auto">
        <h1
          className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-2"
        >
          Create account
        </h1>
        <p className="text-neutral-600 mb-8">
          Enter your details below to create an account.
        </p>
        <RegisterForm csrfToken={csrfToken} redirectTo={redirectTo ?? undefined} />
        <p className="mt-8 text-center text-sm text-neutral-500">
          Already have an account?{" "}
          <Link
            href={redirectTo ? `/login?redirectTo=${encodeURIComponent(redirectTo)}` : "/login"}
            className="text-neutral-900 underline hover:no-underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
