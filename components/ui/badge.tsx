import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border-3 border-ink px-3 py-1 text-[0.68rem] font-black uppercase tracking-tight shadow-brutal-sm",
  {
    variants: {
      variant: {
        default: "bg-white text-ink",
        must: "bg-yellow text-ink shadow-glow",
        blue: "bg-blue text-white",
        pink: "bg-red text-white",
        orange: "bg-red text-white",
        lime: "bg-yellow text-ink",
        ink: "bg-ink text-white"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
