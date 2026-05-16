import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border-3 border-ink px-3 py-1 text-[0.68rem] font-black uppercase tracking-tight shadow-brutal-sm",
  {
    variants: {
      variant: {
        default: "bg-paper text-ink",
        must: "bg-yellow text-ink shadow-glow",
        blue: "bg-blue text-yellow",
        pink: "bg-red text-yellow",
        orange: "bg-red text-ink",
        lime: "bg-yellow text-ink",
        ink: "bg-ink text-yellow"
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
