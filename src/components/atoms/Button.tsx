import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base styles
          "inline-flex items-center justify-center font-medium transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          "disabled:opacity-50 disabled:pointer-events-none",
          
          // Variants - ensure visible text on all backgrounds
          {
            "bg-neutral-900 text-white hover:bg-neutral-800 active:bg-neutral-950":
              variant === "primary",
            "bg-neutral-100 text-neutral-900 border border-neutral-300 hover:bg-neutral-200 active:bg-neutral-300":
              variant === "secondary",
            "border-2 border-neutral-700 bg-white text-neutral-900 hover:bg-neutral-900 hover:text-white":
              variant === "outline",
            "bg-transparent text-neutral-900 hover:bg-neutral-100 active:bg-neutral-200":
              variant === "ghost",
          },
          
          // Sizes
          {
            "px-4 py-2 text-sm rounded-md": size === "sm",
            "px-6 py-3 text-base rounded-lg": size === "md",
            "px-8 py-4 text-lg rounded-lg": size === "lg",
          },
          
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
