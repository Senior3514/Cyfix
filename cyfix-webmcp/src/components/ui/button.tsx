import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-teal-400 to-teal-500 text-graphite-950 shadow-glow hover:from-teal-300 hover:to-teal-400 disabled:hover:from-teal-400 disabled:hover:to-teal-500",
  secondary:
    "bg-white/[0.06] text-white border border-white/10 backdrop-blur-md hover:bg-white/10 hover:border-white/20",
  ghost: "bg-transparent text-graphite-500 hover:text-white hover:bg-white/[0.06]",
  danger:
    "bg-severity-critical/10 text-severity-critical border border-severity-critical/30 backdrop-blur-md hover:bg-severity-critical/15",
};

// Minimum heights keep every control inside a comfortable touch target
// rather than the ~28px a text-sized button would otherwise collapse to.
const sizes: Record<Size, string> = {
  sm: "text-xs px-3 py-1.5 gap-1.5 min-h-[36px]",
  md: "text-sm px-4 py-2.5 gap-2 min-h-[44px]",
  lg: "text-base px-6 py-3.5 gap-2.5 min-h-[52px]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = "Button";
