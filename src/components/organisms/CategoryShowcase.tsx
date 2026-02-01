import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export interface CategoryShowcaseItem {
  name: string;
  slug: string;
  image: string;
}

const categories: CategoryShowcaseItem[] = [
  { name: "Jumpsuits", slug: "jumpsuits", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80" },
  { name: "Trousers", slug: "trousers", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80" },
  { name: "Denim", slug: "denim", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80" },
  { name: "Skirts", slug: "skirts", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800&q=80" },
  { name: "Tops & Shirts", slug: "tops-shirts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80" },
  { name: "Dresses", slug: "dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80" },
];

export default function CategoryShowcase() {
  return (
    <section className="section-spacing bg-white">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {categories.map((item) => (
            <Link
              key={item.slug}
              href={`/products/${item.slug}`}
              className={cn(
                "group relative aspect-square overflow-hidden bg-neutral-200",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-900"
              )}
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white font-sans">
                <span className="text-2xl md:text-3xl font-semibold">{item.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
