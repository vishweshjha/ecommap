import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  children: React.ReactNode;
}

export default function Heading({
  as: Component = "h2",
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Component
      className={cn("font-sans font-semibold text-neutral-900", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
