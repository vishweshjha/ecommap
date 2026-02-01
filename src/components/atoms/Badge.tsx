import { cn } from "@/lib/utils/cn";
import { BadgeType } from "@/lib/types/product";

export interface BadgeProps {
  type: BadgeType;
  className?: string;
}

export default function Badge({ type, className }: BadgeProps) {
  const badgeConfig = {
    new: {
      label: "New",
      className: "bg-primary-600 text-white",
    },
    sale: {
      label: "Sale",
      className: "bg-red-600 text-white",
    },
    bestseller: {
      label: "Best Seller",
      className: "bg-neutral-900 text-white",
    },
  };

  const config = badgeConfig[type];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wide",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
