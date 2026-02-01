import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types/product";
import { formatPrice } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

export interface HomeProductCardProps {
  product: Product;
  className?: string;
}

export default function HomeProductCard({ product, className }: HomeProductCardProps) {
  const displayPrice = product.salePrice || product.price;

  return (
    <article
      className={cn(
        "group flex flex-col bg-white transition-all duration-300",
        className
      )}
    >
      <Link
        href={`/products/${product.category}/${product.slug}`}
        className="relative aspect-[3/4] overflow-hidden bg-neutral-100 mb-4 flex items-center justify-center"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-col gap-1 text-center">
        <Link
          href={`/products/${product.category}/${product.slug}`}
          className="text-xs font-semibold text-neutral-900 tracking-[0.15em] uppercase hover:text-neutral-600 transition-colors"
        >
          {product.name}
        </Link>
        <p className="text-xs text-neutral-500">
          Women&apos;s Wear
        </p>
        <p className="text-sm font-medium text-neutral-900 mt-1">
          {formatPrice(displayPrice)}
        </p>
      </div>
    </article>
  );
}
