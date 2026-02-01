import NextLink from "next/link";
import { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  variant?: "default" | "button";
}

export default function Link({
  href,
  children,
  variant = "default",
  className,
  ...props
}: LinkProps) {
  return (
    <NextLink
      href={href}
      className={cn(
        "transition-colors duration-200",
        {
          "hover:text-primary text-neutral-900": variant === "default",
          "inline-flex items-center justify-center px-6 py-3 bg-neutral-900 text-white hover:bg-neutral-800 rounded-lg font-medium":
            variant === "button",
        },
        className
      )}
      {...props}
    >
      {children}
    </NextLink>
  );
}
