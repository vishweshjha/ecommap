import Image from "next/image";
import Link from "@/components/atoms/Link";
import Heading from "@/components/atoms/Heading";
import { Category } from "@/lib/types/product";
import { cn } from "@/lib/utils/cn";

export interface CategoryCardProps {
  category: Category;
  className?: string;
}

export default function CategoryCard({
  category,
  className,
}: CategoryCardProps) {
  return (
    <Link
      href={`/products/${category.slug}`}
      className={cn(
        "group relative block overflow-hidden rounded-lg",
        className
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <Heading as="h3" className="text-white text-2xl mb-2">
            {category.name}
          </Heading>
          <p className="text-white/90 text-sm">
            {category.productCount} Products
          </p>
        </div>
      </div>
    </Link>
  );
}
