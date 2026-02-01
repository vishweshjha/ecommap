import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: "xs" | "sm" | "base" | "lg" | "xl";
  muted?: boolean;
  children: React.ReactNode;
}

export default function Text({
  size = "base",
  muted = false,
  className,
  children,
  ...props
}: TextProps) {
  return (
    <p
      className={cn(
        "font-sans",
        {
          "text-xs": size === "xs",
          "text-sm": size === "sm",
          "text-base": size === "base",
          "text-lg": size === "lg",
          "text-xl": size === "xl",
          "text-neutral-600": muted,
          "text-neutral-900": !muted,
        },
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}
