import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.14em] transition-all duration-500 ease-[var(--ease-lux)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-gold text-obsidian hover:bg-gold-soft shadow-[0_10px_30px_-12px_rgba(201,167,106,0.8)]",
        dark: "bg-obsidian text-ivory hover:bg-obsidian-2",
        outline: "border border-current text-current hover:bg-current/10",
        ghostLight: "border border-ivory/40 text-ivory hover:border-gold hover:text-gold",
        link: "px-0 text-bronze underline-offset-8 hover:underline",
      },
      size: { sm: "h-10 px-5", md: "h-12 px-7", lg: "h-14 px-9" },
    },
    defaultVariants: { variant: "gold", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";
export { buttonVariants };
