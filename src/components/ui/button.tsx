import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-500/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-sky-400 to-sky-500 text-slate-950 font-semibold shadow-neomorph-outset-sm hover:from-sky-300 hover:to-sky-400 active:shadow-neomorph-pressed active:translate-y-[1px]",
        secondary:
          "bg-surface text-slate-200 border border-white/5 shadow-neomorph-outset-sm hover:bg-surfaceElevated hover:text-white hover:border-white/10 active:shadow-neomorph-pressed active:translate-y-[1px]",
        outline:
          "border border-white/10 bg-transparent text-slate-300 hover:bg-surfaceElevated/50 hover:text-white active:shadow-neomorph-pressed",
        ghost:
          "text-slate-300 hover:bg-surfaceElevated/60 hover:text-white",
        destructive:
          "bg-red-500/90 text-white shadow-neomorph-outset-sm hover:bg-red-500 active:shadow-neomorph-pressed",
        link: "text-sky-400 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-2xl px-6 text-base font-semibold",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
