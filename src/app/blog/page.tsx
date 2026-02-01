import { Metadata } from "next";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Blog",
  description: "Stories and updates from Nam's Ropa.",
  canonical: "/blog",
});

export default function BlogPage() {
  return (
    <div className="container py-8 lg:py-12">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-8"
      >
        Blog
      </h1>
      <p className="text-neutral-600">New posts coming soon.</p>
    </div>
  );
}
