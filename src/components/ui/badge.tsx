import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-sky-500/15 text-sky-300 border border-sky-500/20 shadow-neomorph-outset-sm",
        secondary:
          "border-transparent bg-surfaceElevated text-slate-300 border border-white/5 shadow-neomorph-inset",
        destructive:
          "border-transparent bg-red-500/15 text-red-300 border border-red-500/20",
        outline: "text-foreground border border-white/10",
        success:
          "border-transparent bg-emerald-500/15 text-emerald-300 border border-emerald-500/20",
        amber:
          "border-transparent bg-amber-500/15 text-amber-300 border border-amber-500/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
