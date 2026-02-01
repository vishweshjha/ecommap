import Image from "next/image";
import Link from "@/components/atoms/Link";
import Badge from "@/components/atoms/Badge";
import Text from "@/components/atoms/Text";
import { Product } from "@/lib/types/product";
import { formatPrice } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

export interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const displayPrice = product.salePrice || product.price;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden transition-all duration-300",
        className
      )}
    >
      <Link
        href={`/products/${product.category}/${product.slug}`}
        className="relative aspect-[3/4] overflow-hidden bg-neutral-100 mb-4"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <Badge type={product.badge} />
          </div>
        )}
        
        {/* Out of Stock Overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
            <Text className="font-medium uppercase tracking-wide">
              Out of Stock
            </Text>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="flex flex-col gap-1">
        <Text size="sm" muted className="uppercase tracking-wide">
          {product.category}
        </Text>
        
        <Link
          href={`/products/${product.category}/${product.slug}`}
          className="font-medium text-neutral-900 hover:text-primary transition-colors"
        >
          {product.name}
        </Link>

        {/* Price */}
        <div className="flex items-center gap-2 mt-1">
          <Text className="font-semibold">
            {formatPrice(displayPrice)}
          </Text>
          {hasDiscount && (
            <Text size="sm" muted className="line-through">
              {formatPrice(product.price)}
            </Text>
          )}
        </div>

        {/* Rating */}
        {product.rating && product.reviewCount && (
          <div className="flex items-center gap-1 mt-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={cn(
                    "w-4 h-4",
                    i < Math.floor(product.rating!)
                      ? "text-yellow-400 fill-current"
                      : "text-neutral-300"
                  )}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <Text size="sm" muted>
              ({product.reviewCount})
            </Text>
          </div>
        )}
      </div>
    </article>
  );
}
